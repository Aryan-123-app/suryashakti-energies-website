/**
 * ═══════════════════════════════════════════════════════════════════
 *  ASSET CONFIG — paste your image paths in `assetPaths` below.
 * ═══════════════════════════════════════════════════════════════════
 *
 *  HOW TO ADD IMAGES:
 *  1. Create folders under `public/assets/` (see folder list below).
 *  2. Copy your image files into the matching folder.
 *  3. Paste the path here, e.g. `/assets/hero/logo.png`
 *
 *  You can also paste a full URL: `https://example.com/image.jpg`
 *
 *  Leave a value as "" (empty string) to keep the built-in fallback
 *  until your file is ready.
 *
 *  FOLDERS (under public/assets/):
 *    hero/  solutions/  calculator/  products/  projects/
 *    why-us/  contact/  footer/  icons/
 * ═══════════════════════════════════════════════════════════════════
 */

export const assetPaths = {
  hero: {
    /**
     * HERO BACKGROUNDS — one per slide (public/assets/hero/)
     * Slide 1 Water Heater → waterHeaterBg
     * Slide 2 Solar PV      → solarPvBg
     * Slide 3 Street Lights → streetLightBg
     *
     * Crop / position → Hero.tsx bg Image `object-cover` / `object-center`
     */
    waterHeaterBg: "/assets/hero/SWH Hero BG.png",
    solarPvBg: "/assets/hero/SPV Hero BG.png",
    streetLightBg: "/assets/hero/Street Light BG.jpg",
    /** Optional tint layer — leave "" for none */
    overlay: "",
    /** Navbar + Footer logo */
    logo: "/assets/hero/Suryashakti Logo.png",
    /**
     * BOTTOM CARD thumbnails — leave "" to reuse matching bg above
     * Card #1 → solarWaterHeater (falls back to waterHeaterBg)
     * Card #2 → solarPv (falls back to solarPvBg)
     * Card #3 → streetLightCard (falls back to streetLightBg)
     */
    solarWaterHeater: "",
    solarPv: "",
    streetLightCard: "",
    ctaIcon: "/assets/hero/cta icon 1.png",
  },
  solutions: {
    back: "/assets/solutions/solutions back.jpeg",
    waterHeater: "/assets/solutions/Solar WH.png",
    solarPanel: "/assets/solutions/spv icon.png",
    streetLamp: "/assets/solutions/SL icon.png",
    gear: "/assets/solutions/Gear.png",
    leaf: "/assets/solutions/leaf icon.png",
    quality: "/assets/solutions/sec icon.png",
    pvSol: "/assets/solutions/Solar Pv.png",
    streetLight: "/assets/solutions/Solar Street Light.png",
    helmet: "/assets/solutions/Helmet.png",
    paper: "",
    earth: "/assets/solutions/Earth.png",
    qualityTag: "/assets/solutions/tick.png",
    line: "", // → /assets/icons/green-line.png
    phone: "/assets/solutions/call.png",
    arrow: "/assets/solutions/Arrow.png",
  },
  calculator: {
    /**
     * CALCULATOR section images — paths below; sizes in SolarCalculator.tsx
     *   back       → section bg: `fill object-cover opacity-20`
     *   house      → header card: `h-[157px] w-[231px] object-contain object-right-top`
     *   wallet etc → input icons: `width={40}` on parent `h-[61px] w-[62px]` box
     *   metric icons → `width={30}` inside `h-[46px] w-[46px]` circle
     */
    back: "/assets/calculator/Solar Calc back.jpg",
    house: "/assets/calculator/Apartment.png",
    wallet: "/assets/calculator/monthly elec bill.png",
    houseIcon: "/assets/calculator/property type.png",
    roof: "/assets/calculator/available roof area.png",
    protect: "/assets/calculator/secu.png",
    thunder: "/assets/calculator/thunder1.png",
    money: "/assets/calculator/25 yrs savings.png",
    leaf: "/assets/calculator/CO2 Reduction.png",
    lightning: "/assets/calculator/thunder1.png",
    solarPanel: "/assets/calculator/system size.png",
    line: "",
    homeSmall: "/assets/calculator/Home.png",
    building: "/assets/calculator/commercial.png",
    location: "/assets/calculator/location icon.png",
    chevron: "/assets/calculator/chevron.png",
  },
  products: {
    /**
     * PRODUCTS section — paste paths; layout per card in components/Products.tsx
     *   pvSol, swh, streetLight, inverterImg → main card photos
     *   back → section background
     */
    back: "/assets/products/Product section back.jpg",
    solarPanel: "/assets/products/spv icon.png",
    waterHeater: "/assets/products/swh icon.png",
    streetLamp: "/assets/products/ssl icon.png",
    inverter: "/assets/products/solar inv icon.png",
    pvSol: "/assets/products/Solar PV.png",
    swh: "/assets/products/Solar WH.png",
    streetLight: "/assets/products/Solar Street Light.png",
    inverterImg: "/assets/products/solar inv img.png",
    line: "",
    checkmark: "/assets/products/premium quality.png",
    premium: "/assets/products/25 warrr.png",
    delivery: "/assets/products/safe delivery.png",
    headset: "/assets/products/expert support.png",
    thunder: "/assets/products/thunder.png",
    warranty: "/assets/products/Long Warranty.png",
    capacity: "/assets/products/Capacity.png",
    solarEnergy: "/assets/products/Saves electricity.png",
    sensor: "/assets/products/Sensor.png",
    backup: "/assets/products/backup.png",
    dynamic: "/assets/products/efficient.png",
    monitoring: "/assets/products/smart monitor.png",
  },
  projects: {
    background: "/assets/projects/projects.jpeg",
    project1: "/assets/projects/project 1.jpeg", // → /assets/projects/industrial-rooftop.jpg
    project2: "/assets/projects/project 2.jpeg",
    project3: "/assets/projects/project 3.jpeg",
    project4: "/assets/projects/project 4.jpeg",
    project5: "/assets/projects/project 5.jpeg",
  },
  whyUs: {
    background: "/assets/why-us/why us back.jpeg",
    centerCircle: "/assets/why-us/why us center img.jpeg", // → /assets/why-us/center-circle.png
    trustedExperience: "/assets/why-us/why us 1.png",
    quality: "/assets/why-us/why us 2.png",
    expertTeam: "/assets/why-us/why us 3.png",
    sustainable: "/assets/why-us/why us 4.png",
    savings: "/assets/why-us/why us 5.png",
    support: "/assets/why-us/why us 6.png",
  },
  contact: {
    /**
     * CONTACT left card — image on LEFT 70%
     * Paste: cardImage: "/assets/contact/contact-card.jpg"
     *
     * Size / split → components/Contact.tsx
     *   • Image column width: `w-[70%]` (text column `w-[30%]`)
     *   • Image fit: `fill` + `object-cover` | `object-contain` + `object-left`
     *   • Card min height: parent `min-h-[392px]`
     */
    background: "/assets/contact/contact back img.jpeg",
    cardImage: "/assets/contact/contact left img.jpeg", // e.g. "/assets/contact/contact-card.jpg"
    callIcon: "",
    emailIcon: "",
    locationIcon: "",
    globeIcon: "",
  },
  footer: {
    logo: "/assets/footer/Suryashakti Logo.png", // → /assets/footer/logo.png  (leave empty to use hero logo)
    /** Social logo images — replace paths when you add PNG/SVG files */
    instagram: "/assets/footer/instagram.png",
    github: "/assets/footer/github.png",
    linkedin: "/assets/footer/linkedin.png",
    gmail: "/assets/footer/gmail.png",
    guaranteeQuality: "",
    guaranteeWarranty: "",
    guaranteeInstall: "",
    guaranteeSupport: "",
  },
} as const;

/**
 * ═══════════════════════════════════════════════════════════════════
 *  SOCIAL LINKS — paste profile URLs when ready (opens in new tab)
 * ═══════════════════════════════════════════════════════════════════
 */
export const socialLinks = {
  /** Paste: https://www.instagram.com/your-page */
  instagram: "",
  /** Paste: https://github.com/your-org */
  github: "",
  /** Paste: https://www.linkedin.com/company/your-page */
  linkedin: "",
  /** Paste: mailto:your@email.com or https://mail.google.com/... */
  gmail: "",
} as const;

/** Built-in fallbacks (Figma preview) — used when assetPaths value is "" */
const fallbacks = {
  hero: {
    waterHeaterBg:
      "https://www.figma.com/api/mcp/asset/ff6b1a79-0c33-41b6-a9a3-65a544d84a15",
    solarPvBg:
      "https://www.figma.com/api/mcp/asset/ead7e01f-de6a-49a9-8e79-6a2b66dd2525",
    streetLightBg:
      "https://www.figma.com/api/mcp/asset/b09c6c13-a711-48c6-904d-33d354e4ddc5",
    overlay:
      "https://www.figma.com/api/mcp/asset/4db73e80-7c9f-4cff-9e58-c1439db5c0fc",
    logo: "https://www.figma.com/api/mcp/asset/010b22a1-aa32-4bb1-b031-62a9ba392f7a",
    solarWaterHeater:
      "https://www.figma.com/api/mcp/asset/ff6b1a79-0c33-41b6-a9a3-65a544d84a15",
    solarPv:
      "https://www.figma.com/api/mcp/asset/ead7e01f-de6a-49a9-8e79-6a2b66dd2525",
    streetLightCard:
      "https://www.figma.com/api/mcp/asset/b09c6c13-a711-48c6-904d-33d354e4ddc5",
    ctaIcon: "/assets/hero/cta icon 1.png",
  },
  solutions: {
    back: "https://www.figma.com/api/mcp/asset/1ae5abe7-3c37-4732-ba43-b598a3d2dc06",
    waterHeater:
      "https://www.figma.com/api/mcp/asset/a7441625-7d3e-4d99-898c-2c92943483ee",
    solarPanel:
      "https://www.figma.com/api/mcp/asset/74bcaa4b-ecee-475d-9fd6-82673a89e6c8",
    streetLamp:
      "https://www.figma.com/api/mcp/asset/6d78342a-bfca-4b23-b6f4-5b92a2b4f5df",
    gear: "https://www.figma.com/api/mcp/asset/37022144-63c7-4585-b633-73a29187061a",
    leaf: "https://www.figma.com/api/mcp/asset/fb5c805b-aef4-4c39-a03f-6828c1bfc8aa",
    quality:
      "https://www.figma.com/api/mcp/asset/c2bb4fb0-0aab-4ca8-bae8-6610609df337",
    pvSol:
      "https://www.figma.com/api/mcp/asset/e67ec601-b9ff-428f-8990-7febe77c4035",
    streetLight:
      "https://www.figma.com/api/mcp/asset/497bee80-378e-439a-bcba-b5a00a2b47a8",
    helmet:
      "https://www.figma.com/api/mcp/asset/687b9157-fe00-44ff-a776-cb986624ece0",
    paper:
      "https://www.figma.com/api/mcp/asset/c5ad3008-df71-4c7a-ad7a-e34ebe1d8a0a",
    earth:
      "https://www.figma.com/api/mcp/asset/729c732e-c4ab-433d-98bd-d4ba834f08f2",
    qualityTag:
      "https://www.figma.com/api/mcp/asset/2a4239df-6792-4755-bfc4-195ad9ca54e8",
    line: "https://www.figma.com/api/mcp/asset/a7cde5ab-c7f6-474e-8118-53941166fd81",
    phone:
      "https://www.figma.com/api/mcp/asset/35888601-cb33-45cd-853f-b1e6c855671f",
    arrow:
      "https://www.figma.com/api/mcp/asset/d1e332de-3f4a-4344-ac7b-5407ffd2b978",
  },
  calculator: {
    back: "https://www.figma.com/api/mcp/asset/ece38b9b-06f2-4e31-a37a-574419688178",
    house:
      "https://www.figma.com/api/mcp/asset/dba7ac15-aef1-4d4f-9518-efc5cb4c643b",
    wallet:
      "https://www.figma.com/api/mcp/asset/efc89502-4c75-439f-8592-e9566875e499",
    houseIcon:
      "https://www.figma.com/api/mcp/asset/8bd80a81-efa1-4ba4-9646-204da343903f",
    roof: "https://www.figma.com/api/mcp/asset/87b2f4ee-9326-410f-8e20-306475aeef05",
    protect:
      "https://www.figma.com/api/mcp/asset/790d52ea-6d37-40c5-bba6-4b21db071675",
    thunder:
      "https://www.figma.com/api/mcp/asset/f01ab072-256d-473c-9436-bbad3bc71677",
    money:
      "https://www.figma.com/api/mcp/asset/eb565072-5834-4d23-b579-9cb0d917456c",
    leaf: "https://www.figma.com/api/mcp/asset/d60aec97-fd88-4f19-a814-0d7f0aa2681b",
    lightning:
      "https://www.figma.com/api/mcp/asset/4720d2d2-1605-40c5-82fd-f4cd57b81bcd",
    solarPanel:
      "https://www.figma.com/api/mcp/asset/36b1c7aa-9f0c-4762-8d91-146e6180c36f",
    line: "https://www.figma.com/api/mcp/asset/2e298f56-7c33-433f-8d59-4542ce01889a",
    homeSmall:
      "https://www.figma.com/api/mcp/asset/c27e399e-c483-46ff-8779-e44d44e918ff",
    building:
      "https://www.figma.com/api/mcp/asset/16f4a0bf-2f1a-40be-b23f-ec226d4c3b5a",
    location:
      "https://www.figma.com/api/mcp/asset/bd785fd0-a766-416b-9b0c-61a9c91e9bf0",
    chevron:
      "https://www.figma.com/api/mcp/asset/b69865be-e5df-4def-a2e6-0ef71b1b34d3",
  },
  products: {
    back: "https://www.figma.com/api/mcp/asset/34330d97-a59e-44f3-b189-11ad7cbbd29b",
    solarPanel:
      "https://www.figma.com/api/mcp/asset/af0cbc14-d69b-4915-b0fc-b71cf4d7e0eb",
    waterHeater:
      "https://www.figma.com/api/mcp/asset/ba9ad91b-3988-4014-bc6f-7ed074c8e11e",
    streetLamp:
      "https://www.figma.com/api/mcp/asset/73a97cf7-a90a-4d29-a48d-4015ff52964c",
    inverter:
      "https://www.figma.com/api/mcp/asset/5487fab9-31ec-4529-9787-87dd517ebc27",
    pvSol:
      "https://www.figma.com/api/mcp/asset/343250fa-b9c1-465a-9151-69d8730dbc59",
    swh: "https://www.figma.com/api/mcp/asset/f27b78fa-ce3c-4633-a973-4d34cbe998ef",
    streetLight:
      "https://www.figma.com/api/mcp/asset/594339b8-d6e2-455f-8e00-4c7d3b302ac7",
    inverterImg:
      "https://www.figma.com/api/mcp/asset/71a4f5a2-c3f5-4f3a-b617-09f6870502b1",
    line: "https://www.figma.com/api/mcp/asset/59d24659-c066-4287-8a95-8d8b6761b862",
    checkmark:
      "https://www.figma.com/api/mcp/asset/4b5a3712-ee4d-4ee8-be27-2ee4ca8fe412",
    premium:
      "https://www.figma.com/api/mcp/asset/1e132339-34cc-46d7-9538-778eb9a1a785",
    delivery:
      "https://www.figma.com/api/mcp/asset/eab7aa3c-caa9-4461-b906-5a9aa0f7be59",
    headset:
      "https://www.figma.com/api/mcp/asset/bae1ab41-eedc-46e1-af5f-4996649a4e62",
    thunder:
      "https://www.figma.com/api/mcp/asset/f61b72d5-e3c9-42e1-b9cc-8f5752fcb1b3",
    warranty:
      "https://www.figma.com/api/mcp/asset/018685c4-2fbe-4333-ab06-11f2842be3f5",
    capacity:
      "https://www.figma.com/api/mcp/asset/bcabb1b2-793b-47c1-bbd9-21b244978c30",
    solarEnergy:
      "https://www.figma.com/api/mcp/asset/83165abc-4b2a-4250-ab2a-b1289b72011f",
    sensor:
      "https://www.figma.com/api/mcp/asset/c3bda460-ce48-4427-811c-31740b294d01",
    backup:
      "https://www.figma.com/api/mcp/asset/2fbae27b-5aee-4c59-a710-27a55a885229",
    dynamic:
      "https://www.figma.com/api/mcp/asset/465d0cb1-ae6d-4db1-b1e0-40e55d8ba185",
    monitoring:
      "https://www.figma.com/api/mcp/asset/5405bb6c-e8d0-46eb-a5bc-e065a767e297",
  },
  projects: {
    project1: "",
    project2: "",
    project3: "",
    project4: "",
    project5: "",
  },
  whyUs: {
    background: resolve(assetPaths.whyUs.background, ""),
    centerCircle: resolve(assetPaths.whyUs.centerCircle, ""),
    trustedExperience: resolve(assetPaths.whyUs.trustedExperience, ""),
    quality: resolve(assetPaths.whyUs.quality, ""),
    expertTeam: resolve(assetPaths.whyUs.expertTeam, ""),
    sustainable: resolve(assetPaths.whyUs.sustainable, ""),
    savings: resolve(assetPaths.whyUs.savings, ""),
    support: resolve(assetPaths.whyUs.support, ""),
  },
  contact: {
    cardImage: "",
    callIcon: "",
    emailIcon: "",
    locationIcon: "",
    globeIcon: "",
  },
  footer: {
    logo: "",
    instagram: "",
    github: "",
    linkedin: "",
    gmail: "",
    guaranteeQuality: "",
    guaranteeWarranty: "",
    guaranteeInstall: "",
    guaranteeSupport: "",
  },
} as const;

function encodeLocalPath(path: string): string {
  if (!path || path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return path
    .split("/")
    .map((segment) => (segment ? encodeURIComponent(segment) : ""))
    .join("/");
}

function resolve(path: string, fallback: string): string {
  const trimmed = path.trim();
  const chosen = trimmed.length > 0 ? trimmed : fallback;
  return encodeLocalPath(chosen);
}

function mapSection(
  paths: Record<string, string>,
  defaults: Record<string, string>,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of Object.keys(defaults)) {
    out[key] = resolve(paths[key] ?? "", defaults[key] ?? "");
  }
  return out;
}

export const images = {
  hero: {
    ...mapSection(assetPaths.hero, fallbacks.hero),
    overlay: resolve(assetPaths.hero.overlay, ""),
    solarWaterHeater: resolve(
      assetPaths.hero.solarWaterHeater,
      resolve(assetPaths.hero.waterHeaterBg, fallbacks.hero.solarWaterHeater),
    ),
    solarPv: resolve(
      assetPaths.hero.solarPv,
      resolve(assetPaths.hero.solarPvBg, fallbacks.hero.solarPv),
    ),
    streetLightCard: resolve(
      assetPaths.hero.streetLightCard,
      resolve(assetPaths.hero.streetLightBg, fallbacks.hero.streetLightCard),
    ),
  } as Record<string, string>,
  solutions: mapSection(assetPaths.solutions, fallbacks.solutions),
  calculator: mapSection(assetPaths.calculator, fallbacks.calculator),
  products: mapSection(assetPaths.products, fallbacks.products),
  projects: {
    background: resolve(assetPaths.projects.background, ""),
    project1: resolve(
      assetPaths.projects.project1,
      fallbacks.products.pvSol,
    ),
    project2: resolve(
      assetPaths.projects.project2,
      fallbacks.products.streetLight,
    ),
    project3: resolve(assetPaths.projects.project3, fallbacks.products.swh),
    project4: resolve(
      assetPaths.projects.project4,
      fallbacks.solutions.pvSol,
    ),
    project5: resolve(
      assetPaths.projects.project5,
      fallbacks.solutions.pvSol,
    ),
  },
  whyUs: {
    background: resolve(assetPaths.whyUs.background, ""),
    centerCircle: resolve(assetPaths.whyUs.centerCircle, ""),
    trustedExperience: resolve(assetPaths.whyUs.trustedExperience, ""),
    quality: resolve(assetPaths.whyUs.quality, ""),
    expertTeam: resolve(assetPaths.whyUs.expertTeam, ""),
    sustainable: resolve(assetPaths.whyUs.sustainable, ""),
    savings: resolve(assetPaths.whyUs.savings, ""),
    support: resolve(assetPaths.whyUs.support, ""),
  },
  contact: {
    background: resolve(assetPaths.contact.background, ""),
    cardImage: resolve(assetPaths.contact.cardImage, ""),
    callIcon: resolve(assetPaths.contact.callIcon, ""),
    emailIcon: resolve(assetPaths.contact.emailIcon, ""),
    locationIcon: resolve(assetPaths.contact.locationIcon, ""),
    globeIcon: resolve(assetPaths.contact.globeIcon, ""),
  },
  footer: {
    logo: resolve(assetPaths.footer.logo, fallbacks.hero.logo),
    instagram: resolve(assetPaths.footer.instagram, ""),
    github: resolve(assetPaths.footer.github, ""),
    linkedin: resolve(assetPaths.footer.linkedin, ""),
    gmail: resolve(assetPaths.footer.gmail, ""),
    guaranteeQuality: resolve(assetPaths.footer.guaranteeQuality, ""),
    guaranteeWarranty: resolve(assetPaths.footer.guaranteeWarranty, ""),
    guaranteeInstall: resolve(assetPaths.footer.guaranteeInstall, ""),
    guaranteeSupport: resolve(assetPaths.footer.guaranteeSupport, ""),
  },
} as const;

/** Resolve social href — returns undefined if link not set yet */
export function socialHref(key: keyof typeof socialLinks): string | undefined {
  const url = socialLinks[key].trim();
  return url.length > 0 ? url : undefined;
}
