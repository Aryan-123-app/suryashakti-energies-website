"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import SpringButton from "@/components/SpringButton";
import { images } from "@/lib/assets";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  PROJECTS — image paths & layout
 * ═══════════════════════════════════════════════════════════════════
 *
 *  IMAGE PATHS → lib/assets.ts → assetPaths.projects (project1–project5)
 *
 *  MAIN STAGE (large featured image):
 *    Stage: `min-h-[420px] lg:min-h-[480px]`
 *    Image: `fill object-cover opacity-60` — change opacity or object-position
 *
 *  FILMSTRIP THUMBNAILS (side list):
 *    Thumb box: `h-[80px] w-[90px]`
 *    Image: `fill object-cover` — use object-contain object-center if needed
 *
 *  Per-project override → add `imageLayout` on each item in `projects[]`:
 *    stageImageClass, thumbBoxClass, thumbImageClass
 * ═══════════════════════════════════════════════════════════════════
 */

interface ProjectImageLayout {
  stageImageClass?: string;
  thumbBoxClass?: string;
  thumbImageClass?: string;
}

interface ProjectEntry {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  stats: { label: string; value: string }[];
  summary: string;
  imageLayout?: ProjectImageLayout;
}

const DEFAULT_PROJECTS: ProjectEntry[] = [
  {
    id: "01",
    title: "Industrial Rooftop Solar Project",
    location: "Ahmedabad , Gujrat",
    category: "Solar PV",
    image: images.projects.project1,
    imageLayout: {
      // stageImageClass: "object-cover object-center opacity-60",
      // thumbBoxClass: "relative h-[80px] w-[90px] shrink-0",
      // thumbImageClass: "object-cover object-center",
    },
    stats: [
      { label: "Capacity", value: "500 kW" },
      { label: "CO2 Offset", value: "780 Tons / Year" },
      { label: "Annual Generation", value: "7,20,000 kWh" },
    ],
    summary:
      "Large-scale industrial rooftop installation delivering clean power and significant cost savings for manufacturing operations.",
  },
  {
    id: "02",
    title: "Solar Street Light Installation",
    location: "Indore , Madhya Pradhesh",
    category: "Solar Street Light",
    image: images.projects.project2,
    stats: [
      { label: "Lights Installed", value: "250 +" },
      { label: "CO2 Offset", value: "90 Tons / Year" },
      { label: "Coverage Area", value: "15+ kms" },
    ],
    summary:
      "Autonomous solar street lighting across municipal roads—improving safety with zero grid dependency.",
  },
  {
    id: "03",
    title: "House SWH Installation",
    location: "Jaipur , Rajasthan",
    category: "Solar WH",
    image: images.projects.project3,
    stats: [
      { label: "System Type", value: "ETC 300 LPD" },
      { label: "Savings", value: "Up to 70%" },
      { label: "Payback", value: "2.5 Years" },
    ],
    summary:
      "Residential solar water heating delivering reliable hot water with dramatically reduced electricity bills.",
  },
  {
    id: "04",
    title: "Community Solar Power Plant",
    location: "Pune , Maharashtra",
    category: "Solar PV",
    image: images.projects.project4,
    stats: [
      { label: "Capacity", value: "150 kW" },
      { label: "Homes Powered", value: "120+" },
      { label: "CO2 Offset", value: "180 Tons / Year" },
    ],
    summary:
      "Shared community solar plant empowering neighborhoods with affordable, clean energy access.",
  },
  {
    id: "05",
    title: "Government Building Solar Installation",
    location: "Lucknow , Uttar Pradesh",
    category: "Solar PV",
    image: images.projects.project5,
    stats: [
      { label: "Capacity", value: "200 kW" },
      { label: "CO2 Offset", value: "320 Tons / Year" },
      { label: "Annual Generation", value: "3,00,000 kWh" },
    ],
    summary:
      "Government facility solar deployment supporting public-sector sustainability and energy independence goals.",
  },
];

const impactStats = [
  { value: "25+", label: "Projects Completed", icon: "☀️" },
  { value: "5.2 MW+", label: "Capacities Installed", icon: "⚡" },
  { value: "3000+", label: "Happy Customers", icon: "👥" },
  { value: "4000+", label: "Tons of CO2 Offset Yearly", icon: "🌿" },
];

export default function Projects() {
  const [projects, setProjects] = useState<ProjectEntry[]>(DEFAULT_PROJECTS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [lightboxProject, setLightboxProject] = useState<ProjectEntry | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    let active = true;
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (data.success && data.projects && active) {
          setProjects(data.projects);
        }
      } catch (err) {
        console.error("Failed to load projects:", err);
      }
    }
    fetchProjects();
    return () => {
      active = false;
    };
  }, []);

  const activeIndexToUse = activeIndex >= projects.length ? 0 : activeIndex;
  const active = projects[activeIndexToUse] || null;

  const goTo = (index: number) => {
    if (projects.length === 0) return;
    setDirection(index > activeIndexToUse ? 1 : -1);
    setActiveIndex(index);
    setShowDetails(false);
  };

  const openLightbox = (project: ProjectEntry) => setLightboxProject(project);
  const closeLightbox = () => {
    setLightboxProject(null);
    setShowDetails(false);
  };

  const goPrev = () => {
    if (projects.length === 0) return;
    const next = (activeIndexToUse - 1 + projects.length) % projects.length;
    goTo(next);
  };

  const goNext = () => {
    if (projects.length === 0) return;
    const next = (activeIndexToUse + 1) % projects.length;
    goTo(next);
  };

  if (projects.length === 0) {
    return (
      <section id="projects" className="relative overflow-hidden py-16 lg:py-14.25">
        <div className="absolute inset-0">
          <Image
            src={images.projects.background}
            alt=""
            fill
            className="object-cover opacity-10"
            unoptimized
          />
        </div>
        <div className="relative mx-auto max-w-360 px-6 lg:px-10">
          <SectionHeading
            label="OUR PROJECTS"
            lineSrc={images.products.line}
            title="Powering Real Impact"
            subtitle="From Rooftop to Communities , delivering clean energy where it matters the most ."
          />
          <div className="text-center py-16 bg-white/5 backdrop-blur-sm rounded-3xl border border-brand-blue/10 p-8 shadow-card">
            <p className="font-afacad text-lg text-brand-blue/60">No projects available at the moment. Check back soon!</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="relative overflow-hidden py-16 lg:py-14.25">
      <div className="absolute inset-0">
        <Image
          src={images.projects.background}
          alt=""
          fill
          className="object-cover opacity-10"
          unoptimized
        />
      </div>
      <div className="relative mx-auto max-w-360 px-6 lg:px-10">
        <SectionHeading
          label="OUR PROJECTS"
          lineSrc={images.products.line}
          title="Powering Real Impact"
          subtitle="From Rooftop to Communities , delivering clean energy where it matters the most ."
        />

        {/* Advanced gallery — featured viewer + filmstrip */}
        <div className="mx-auto max-w-300">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
            {/* Main stage */}
            <div className="relative overflow-hidden rounded-3xl bg-brand-blue shadow-card">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={active.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -40 }}
                  transition={{ duration: 0.4 }}
                  className="group relative min-h-130 overflow-hidden rounded-4xl border border-white/10 shadow-[0_40px_80px_rgba(13,13,62,0.22)] cursor-pointer"
                  onClick={() => setShowDetails((prev) => !prev)}
                >
                  <Image
                    src={active.image}
                    alt={active.title}
                    fill
                    className={
                      active.imageLayout?.stageImageClass ??
                      "object-cover object-center"
                    }
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-black/20 transition-opacity duration-300 group-hover:bg-black/40" />
                  <div className="absolute inset-0 bg-linear-to-t from-brand-blue/90 via-brand-blue/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="absolute right-4 top-16 z-30 flex items-center gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                    <SpringButton
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        openLightbox(active);
                      }}
                      aria-label="Open full-screen project image"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue/80 text-white shadow-md backdrop-blur-xs hover:bg-brand-blue/90"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </SpringButton>
                  </div>

                  <div className={`absolute inset-0 flex flex-col justify-end p-6 lg:p-10 transition-all duration-300 ${
                    showDetails
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none sm:group-hover:opacity-100 sm:group-hover:pointer-events-auto"
                  }`}>
                    <span className="mb-2 inline-block w-fit rounded-full bg-brand-green/20 px-3 py-1 font-afacad text-[12px] text-accent-green">
                      {active.category}
                    </span>
                    <span className="font-abhaya text-[72px] leading-none text-white/10 lg:text-[90px]">
                      {active.id}
                    </span>
                    <h3 className="-mt-6 font-abhaya text-[32px] text-white lg:text-[40px]">
                      {active.title}
                    </h3>
                    <p className="mt-2 flex items-center gap-2 font-afacad text-[14px] text-white/70">
                      <span>📍</span> {active.location}
                    </p>
                    <p className="mt-4 max-w-140 font-afacad text-[15px] leading-relaxed text-white/80">
                      {active.summary}
                    </p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      {active.stats.map((stat) => (
                        <div key={stat.label} className="rounded-[18px] bg-white/10 p-3 backdrop-blur-sm">
                          <p className="font-afacad text-[10px] uppercase tracking-wide text-white/60">
                            {stat.label}
                          </p>
                          <p className="font-afacad text-[16px] font-semibold text-accent-green">
                            {stat.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Nav arrows */}
              <div className="absolute right-4 top-4 z-30 flex gap-2">
                <SpringButton
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous project"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
                >
                  ←
                </SpringButton>
                <SpringButton
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next project"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
                >
                  →
                </SpringButton>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-blue/70">
                  Project carousel
                </p>
                <div className="flex gap-2">
                  <SpringButton
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous project"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-brand-blue backdrop-blur-sm hover:bg-white/20"
                  >
                    ←
                  </SpringButton>
                  <SpringButton
                    type="button"
                    onClick={goNext}
                    aria-label="Next project"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-brand-blue backdrop-blur-sm hover:bg-white/20"
                  >
                    →
                  </SpringButton>
                </div>
              </div>

              <div className="relative">
                <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pl-2 pr-1 scroll-smooth">
                  {projects.map((project, index) => (
                    <SpringButton
                      key={project.id}
                      type="button"
                      onClick={() => goTo(index)}
                      className={`group relative min-w-55 max-w-55 overflow-hidden rounded-[20px] border border-transparent bg-white text-left shadow-[0_12px_24px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-0.5 hover:border-brand-green/30 snap-start ${
                        activeIndex === index
                          ? "border-brand-green shadow-[0_14px_30px_rgba(22,190,48,0.12)]"
                          : ""
                      }`}
                    >
                      <div className="relative h-32.5 w-full overflow-hidden bg-[#f5f7ff]">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover object-center transition duration-500 group-hover:scale-105"
                          unoptimized
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-abhaya text-[14px] text-brand-blue">
                            {project.title}
                          </p>
                          <span className="inline-flex rounded-full bg-brand-green/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-green">
                            {project.category}
                          </span>
                        </div>
                        <p className="mt-2 text-[12px] text-brand-blue/60">
                          {project.location}
                        </p>
                      </div>

                      <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                        <div className="absolute inset-0 bg-brand-blue/85" />
                        <div className="relative flex h-full flex-col justify-between p-4 text-white">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7ef48f]">
                              {project.category}
                            </p>
                            <p className="mt-2 text-sm leading-snug">
                              {project.summary}
                            </p>
                          </div>
                          <SpringButton
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              openLightbox(project);
                            }}
                            className="mt-4 inline-flex h-9 items-center gap-2 rounded-full bg-brand-green px-3 text-[13px] font-semibold text-brand-blue"
                          >
                            👁 View
                          </SpringButton>
                        </div>
                      </div>
                    </SpringButton>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Impact bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 flex max-w-264.75 flex-wrap items-center justify-between gap-6 rounded-[20px] bg-white px-6 py-4 shadow-card lg:px-8"
        >
          <p className="font-abhaya text-[18px] text-brand-blue">
            Our Impact In Numbers
          </p>
          {impactStats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-3">
              <span className="text-xl">{stat.icon}</span>
              <div>
                <p className="font-afacad text-[15px] font-bold text-brand-blue">
                  {stat.value}
                </p>
                <p className="font-afacad text-[9px] text-black/60">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        <AnimatePresence>
          {lightboxProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-4"
              onClick={closeLightbox}
            >
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  closeLightbox();
                }}
                className="absolute right-4 top-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-black/80 text-white shadow-lg transition hover:bg-black/90 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Close project preview"
              >
                <span className="text-[20px] leading-none">✕</span>
              </button>
              <motion.div
                initial={{ scale: 0.98, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.98, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative w-full max-w-300 max-h-[calc(100vh-2rem)] overflow-y-auto rounded-4xl border border-white/10 bg-[#02021a] shadow-[0_0_120px_rgba(0,0,0,0.8)]"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={closeLightbox}
                  className="absolute right-4 top-4 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white shadow-lg transition hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="Close project preview"
                >
                  <span className="text-[18px] leading-none">✕</span>
                </button>
                <div className="relative h-[65vh] min-h-105 w-full">
                  <Image
                    src={lightboxProject.image}
                    alt={lightboxProject.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div className="space-y-4 p-6 text-white">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-abhaya text-[28px] text-white">
                        {lightboxProject.title}
                      </p>
                      <p className="text-sm text-white/70">{lightboxProject.location}</p>
                    </div>
                    <span className="inline-flex rounded-full bg-brand-green/20 px-4 py-2 text-sm font-semibold text-brand-green">
                      {lightboxProject.category}
                    </span>
                  </div>
                  <p className="max-w-215 text-sm leading-relaxed text-white/80">
                    {lightboxProject.summary}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {lightboxProject.stats.map((stat) => (
                      <div key={stat.label} className="rounded-[18px] bg-white/10 p-4">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#a0f7b1]/80">
                          {stat.label}
                        </p>
                        <p className="mt-2 text-lg font-semibold text-white">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
