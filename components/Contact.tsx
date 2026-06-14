"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import SpringButton from "@/components/SpringButton";
import { images } from "@/lib/assets";

/**
 * ═══════════════════════════════════════════════════════════════════
 *  CONTACT — image paths & layout
 * ═══════════════════════════════════════════════════════════════════
 *
 *  CARD IMAGE → lib/assets.ts → assetPaths.contact.cardImage
 *
 *  LEFT CARD SPLIT:
 *    Image column: `w-[70%]` — change to w-[60%] / w-[80%]
 *    Text column:  `w-[30%]`
 *    Card height:  `min-h-[392px]` on parent
 *
 *  IMAGE inside 70% column:
 *    `fill object-cover object-left` — try object-center, object-contain
 *
 *  FORM: no images (field icons are inline SVG in FieldIcon)
 * ═══════════════════════════════════════════════════════════════════
 */

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const contactInfo = [
  {
    title: "Call Us",
    lines: ["+91 84460 79989 / 020 4600 0816", "Mon - Sat : 9:00 AM - 6:00 PM"],
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.56 1 1 0 01-.25 1.01l-2.2 2.22z" />
      </svg>
    ),
  },
  {
    title: "Email Us",
    lines: ["prashant28.suryashakti@gmail.com", "We'll reply within 24 hours"],
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
  {
    title: "Our Office",
    lines: [
      "Suryashakti Energies, D.S.K Vishwa, near Chavan Baug, Dhayari, Sinhagad Road, Pune - 411041",
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
      </svg>
    ),
  },
  {
    title: "Visit Us",
    lines: ["www.suryashaktienergies.com", "Explore our services online."],
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm7.93 9h-3.16a15.3 15.3 0 00-1.2-5.02A8.03 8.03 0 0119.93 11zM12 4.07c1.05 1.37 1.86 3.05 2.25 4.93H9.75c.39-1.88 1.2-3.56 2.25-4.93zM4.07 13h3.16c.18 1.75.68 3.4 1.43 4.87A8.03 8.03 0 014.07 13zm3.16-2H4.07a8.03 8.03 0 014.59-5.02A15.3 15.3 0 007.23 11zm1.52 6.87c-.75-1.47-1.25-3.12-1.43-4.87h3.16a15.3 15.3 0 01-1.73 4.87zM12 19.93c-1.05-1.37-1.86-3.05-2.25-4.93h4.5c-.39 1.88-1.2 3.56-2.25 4.93zm3.25-6.87a15.3 15.3 0 011.73-4.87h3.16a8.03 8.03 0 01-4.59 5.02h-2.3zm2.3-2h2.3a8.03 8.03 0 00-4.59-5.02 15.3 15.3 0 011.29 5.02z" />
      </svg>
    ),
  },
];

const formFields = [
  { key: "name" as const, placeholder: "Your Name", type: "text", icon: "user", half: true },
  { key: "email" as const, placeholder: "Your Email", type: "email", icon: "mail", half: true },
  { key: "phone" as const, placeholder: "Your Phone Number", type: "tel", icon: "phone", half: false },
  { key: "subject" as const, placeholder: "Subject", type: "text", icon: "edit", half: false },
];

function FieldIcon({ type }: { type: string }) {
  const cls = "h-[18px] w-[18px] text-[#0d0dff]";
  if (type === "user")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.62-9.6 4.8V22h19.2v-2.4c0-3.18-6.4-4.8-9.6-4.8z" />
      </svg>
    );
  if (type === "mail")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
        <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    );
  if (type === "phone")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.56 1 1 0 01-.25 1.01l-2.2 2.22z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cls}>
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
    </svg>
  );
}

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email";
  }
  if (!data.phone.trim()) {
    errors.phone = "Phone is required";
  } else if (!/^[+]?[\d\s-]{10,}$/.test(data.phone)) {
    errors.phone = "Enter a valid phone number";
  }
  if (!data.subject.trim()) errors.subject = "Subject is required";
  if (!data.message.trim()) errors.message = "Message is required";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [cardImageOk, setCardImageOk] = useState(false);

  const cardImageSrc = images.contact.cardImage;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");
      setStatus("success");
      setFeedback("Thank you! Your message has been sent successfully.");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error && error.message
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-16 lg:py-14.25">
      <div className="absolute inset-0 z-0">
        <Image
          src={images.contact.background}
          alt="Contact background"
          fill
          className="object-cover opacity-30"
          unoptimized
        />
      </div>

      <div className="relative mx-auto max-w-360 px-6 lg:px-15">
        <SectionHeading
          label="GET IN TOUCH"
          lineSrc={images.products.line}
          title="Contact Us"
          subtitle="We're here to answer your questions and help you switch to clean energy."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Left contact card — full image on mobile, details below in 2x2 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col overflow-hidden rounded-[20px] bg-[#efefef] shadow-card lg:flex-row"
          >
            <div className="relative h-70 sm:h-90 lg:h-auto lg:w-[60%] shrink-0 bg-linear-to-br from-brand-green/30 to-brand-blue">
              {cardImageSrc ? (
                <Image
                  src={cardImageSrc}
                  alt="Contact"
                  fill
                  className={`object-cover object-center transition-opacity ${cardImageOk ? "opacity-100" : "opacity-0"}`}
                  onLoad={() => setCardImageOk(true)}
                  onError={() => setCardImageOk(false)}
                  unoptimized
                />
              ) : null}
              {!cardImageOk && (
                <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
                  <p className="font-afacad text-[11px] leading-snug text-white/40">
                    Add image:
                    <br />
                    <span className="text-white/60">/assets/contact/contact-card.jpg</span>
                    <br />
                    then paste path in{" "}
                    <span className="text-accent-green">assetPaths.contact.cardImage</span>
                  </p>
                </div>
              )}
            </div>

            {/* Details below on mobile, 2x2 grid; desktop becomes right-side stacked column */}
            <div className="w-full lg:w-[40%] px-4 py-6 sm:px-6 sm:py-8">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
                {contactInfo.map((info) => (
                  <div key={info.title} className="min-w-0 rounded-[18px] bg-white/80 p-4 shadow-[0_8px_20px_rgba(0,0,0,0.05)] backdrop-blur-sm">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-5.5 w-5.5 items-center justify-center rounded-full bg-brand-green/20 text-[#0baa0e]">
                        {info.icon}
                      </div>
                      <h3 className="font-abhaya text-[20px] font-bold leading-tight text-[#0934b3] sm:text-[14px]">
                        {info.title}
                      </h3>
                    </div>
                    {info.lines.map((line) => (
                      <p
                        key={line}
                        className="wrap-break-word font-afacad text-[13px] leading-tight text-[#000000] sm:text-[11px]"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right form card */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-[20px] bg-white p-6 shadow-card sm:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {formFields.map((field) => (
                <div
                  key={field.key}
                  className={field.half ? "" : "sm:col-span-2"}
                >
                  <div className="flex items-center gap-3 rounded-lg border border-black/10 bg-[#f5f5f5] px-3 py-2.5 focus-within:border-[#0d0dff]/40">
                    <FieldIcon type={field.icon} />
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.key]}
                      onChange={(e) =>
                        setForm({ ...form, [field.key]: e.target.value })
                      }
                      className="min-w-0 flex-1 bg-transparent font-afacad text-[15px] text-brand-blue placeholder:text-black/40 outline-none"
                    />
                  </div>
                  {errors[field.key] && (
                    <p className="mt-1 font-afacad text-[11px] text-red-500">
                      {errors[field.key]}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4">
              <div className="flex items-start gap-3 rounded-lg border border-black/10 bg-[#f5f5f5] px-3 py-2.5 focus-within:border-[#0d0dff]/40">
                <FieldIcon type="edit" />
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="min-w-0 flex-1 resize-none bg-transparent font-afacad text-[15px] text-brand-blue placeholder:text-black/40 outline-none"
                />
              </div>
              {errors.message && (
                <p className="mt-1 font-afacad text-[11px] text-red-500">
                  {errors.message}
                </p>
              )}
            </div>

            {feedback && (
              <p
                className={`mt-4 text-center font-afacad text-[14px] ${
                  status === "success" ? "text-brand-green" : "text-red-500"
                }`}
              >
                {feedback}
              </p>
            )}

            <div className="mt-6 flex justify-center">
              <SpringButton
                type="submit"
                disabled={status === "loading"}
                className="flex h-10 min-w-50 items-center justify-center gap-2 rounded-[20px] bg-linear-to-r from-brand-blue to-accent-blue px-10 font-afacad text-[15px] text-white disabled:opacity-60"
              >
                {status === "loading" ? "Sending..." : "Send Message"}
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
                </svg>
              </SpringButton>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
