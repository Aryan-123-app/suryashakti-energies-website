"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import SpringButton from "@/components/SpringButton";
import { images, socialHref } from "@/lib/assets";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  FOOTER — image paths & layout
 * ═══════════════════════════════════════════════════════════════════
 *
 *  PATHS → lib/assets.ts
 *    footer.logo, footer.instagram/github/linkedin/gmail
 *    footer.guaranteeQuality / guaranteeWarranty / guaranteeInstall / guaranteeSupport
 *    socialLinks → profile URLs
 *
 *  BRAND LOGO:  box `h-[69px] w-[62px]` | Image `fill object-contain`
 *  SOCIAL:      circle `h-[25px] w-[25px]` | logo Image `width={15} height={15}`
 *  GUARANTEE:   icon `width={22} height={22} object-contain`
 *  BOTTOM ROW:  flex row — feature min-width `min-w-[150px]`, © `whitespace-nowrap`
 * ═══════════════════════════════════════════════════════════════════
 */

const quickLinks = [
  "Home",
  "Solutions",
  "Solar Calculator",
  "Products",
  "Projects",
  "Why Us",
  "Contact Us",
];

const productLinks = [
  "Solar Rooftop PV System",
  "Solar Water Heater System",
  "Solar Street Lights",
  "Solar Inverter",
];

const serviceLinks = [
  "Rooftop Solar Solutions",
  "On-Grid and Off-Grid Systems",
  "Solar Installation",
  "Net Metering Support",
  "Maintenance and Support",
  "Energy Consultations",
];

const guarantees = [
  {
    title: "High Quality Products",
    desc: "Build to last , certify and reliable.",
    iconKey: "guaranteeQuality" as const,
    emoji: "🛡️",
  },
  {
    title: "25+ Years Warranty",
    desc: "Long - term Performance assurance",
    iconKey: "guaranteeWarranty" as const,
    emoji: "👍",
  },
  {
    title: "Expert Installation",
    desc: "Trained Professionals at your service",
    iconKey: "guaranteeInstall" as const,
    emoji: "🔧",
  },
  {
    title: "After Sales Support",
    desc: "Always here when you need us",
    iconKey: "guaranteeSupport" as const,
    emoji: "🎧",
  },
];

/**
 * Social icons — paste logo paths in lib/assets.ts → assetPaths.footer
 * Paste profile URLs in lib/assets.ts → socialLinks
 *
 * To update social links:
 * 1) Open lib/assets.ts
 * 2) Find the socialLinks object
 * 3) Set instagram, github, linkedin, gmail to your profile URLs
 */
const socialItems = [
  {
    key: "instagram" as const,
    label: "Instagram",
    iconPath: images.footer.instagram,
    /** assetPaths.footer.instagram → /assets/footer/instagram.png */
  },
  {
    key: "github" as const,
    label: "GitHub",
    iconPath: images.footer.github,
    /** assetPaths.footer.github → /assets/footer/github.png */
  },
  {
    key: "linkedin" as const,
    label: "LinkedIn",
    iconPath: images.footer.linkedin,
    /** assetPaths.footer.linkedin → /assets/footer/linkedin.png */
  },
  {
    key: "gmail" as const,
    label: "Email",
    iconPath: images.footer.gmail,
    /** assetPaths.footer.gmail → /assets/footer/gmail.png */
  },
];

function SocialIcon({
  iconPath,
  label,
}: {
  iconPath: string;
  label: string;
}) {
  if (iconPath) {
    return (
      <Image
        src={iconPath}
        alt={label}
        width={18}
        height={18}
        className="object-contain"
        unoptimized
      />
    );
  }
  return (
    <span className="font-afacad text-[9px] uppercase text-white/50">
      {label.slice(0, 2)}
    </span>
  );
}

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [newsletterFeedback, setNewsletterFeedback] = useState("");

  const handleNewsletterSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setNewsletterStatus("loading");
    setNewsletterFeedback("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterStatus("error");
      setNewsletterFeedback("Enter a valid email address.");
      return;
    }

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail.trim() }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Failed to subscribe.");
      setNewsletterStatus("success");
      setNewsletterFeedback(result.message || "Subscribed successfully! Check your inbox soon.");
      setNewsletterEmail("");
    } catch (error) {
      setNewsletterStatus("error");
      setNewsletterFeedback(
        error instanceof Error && error.message
          ? error.message
          : "Subscription failed. Please try again.",
      );
    }
  };

  return (
    <footer className="bg-brand-blue text-white">
      <div className="mx-auto max-w-360 px-6 py-10 lg:px-9.25">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="relative h-17.25 w-15.5">
                <Image
                  src={images.footer.logo}
                  alt="Suryashakti logo"
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <div>
                <p className="font-abhaya text-[18px] tracking-wide">
                  SURYASHAKTI ENERGIES
                </p>
                <p className="font-afacad text-[13px] text-accent-green">
                  Powering Tomorow , Sustainably !
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-61.75 font-afacad text-[11px] text-white/70">
              We provide reliable , efficient and sustainable solar solutions
              for homes, businesses and communities.
            </p>
            <div className="mt-4 flex gap-3">
              {socialItems.map(({ key, label, iconPath }) => {
                const href = socialHref(key);
                const inner = (
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15 shadow-[inset_0_4px_10px_rgba(255,255,255,0.22),0_16px_32px_-18px_rgba(0,0,0,0.75)] transition hover:bg-white/20">
                    <SocialIcon iconPath={iconPath} label={label} />
                  </div>
                );
                if (href) {
                  return (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                    >
                      {inner}
                    </a>
                  );
                }
                return (
                  <div key={key} aria-label={`${label} (add link in socialLinks)`}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-abhaya text-[20px] font-bold text-brand-green">QUICK LINKS</h4>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <Link
                    href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                    className="font-afacad text-[14px] text-white/70 transition hover:text-accent-green"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-abhaya text-[20px] font-bold text-brand-green">OUR PRODUCTS</h4>
            <ul className="mt-4 space-y-2">
              {productLinks.map((link) => (
                <li key={link} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                  <span className="font-afacad text-[14px] text-white/70">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-abhaya text-[20px] font-bold text-brand-green">OUR SERVICES</h4>
            <ul className="mt-4 space-y-2">
              {serviceLinks.map((link) => (
                <li key={link} className="flex items-center gap-2">
                  <span className="text-brand-green">✓</span>
                  <span className="font-afacad text-[14px] text-white/70">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-abhaya text-[20px] font-bold text-brand-green">NEWSLETTER</h4>
            <p className="mt-4 font-afacad text-[12px] text-white/70">
              Subscribe to get updates to new products , offers & solar
              insights.
            </p>
            <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(event) => setNewsletterEmail(event.target.value)}
                className="h-7.25 flex-1 rounded-[5px] border border-white/15 bg-white/10 px-3 font-afacad text-[12px] text-white placeholder:text-white/50 outline-none focus:border-accent-green"
              />
              <SpringButton
                type="submit"
                disabled={newsletterStatus === "loading"}
                className="flex h-7.25 items-center justify-center rounded-[5px] bg-brand-green px-4 text-[12px] text-brand-blue disabled:opacity-70"
                aria-label="Subscribe"
              >
                {newsletterStatus === "loading" ? "Subscribing..." : "Subscribe"}
              </SpringButton>
            </form>
            {newsletterFeedback && (
              <p className={`mt-3 text-sm ${newsletterStatus === "success" ? "text-brand-green" : "text-white/70"}`}>
                {newsletterFeedback}
              </p>
            )}
          </div>
        </div>

        {/* Bottom bar — 4 features + © line in one horizontal row */}
        <div className="flex items-center gap-4 overflow-x-auto rounded-[26px] border border-white/10 bg-[#091131]/95 px-4 py-6 shadow-[inset_0_2px_4px_rgba(255,255,255,0.08),0_24px_64px_-28px_rgba(0,0,0,0.8)] lg:gap-6">
          {guarantees.map((item) => {
            const iconSrc = images.footer[item.iconKey];
            return (
              <div
                key={item.title}
                className="flex min-w-37.5 shrink-0 items-start gap-2 sm:min-w-42.5 lg:min-w-0 lg:flex-1 lg:gap-3"
              >
                {iconSrc ? (
                  <Image
                    src={iconSrc}
                    alt=""
                    width={22}
                    height={22}
                    className="shrink-0 object-contain"
                    unoptimized
                  />
                ) : (
                  <span className="text-lg">{item.emoji}</span>
                )}
                <div>
                  <p className="font-afacad text-[13px] font-semibold leading-tight">
                    {item.title}
                  </p>
                  <p className="font-afacad text-[11px] leading-snug text-white/60">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
          <p className="ml-auto shrink-0 whitespace-nowrap font-afacad text-[11px] text-white/50">
            © 2026 Suryashakti Energies All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
