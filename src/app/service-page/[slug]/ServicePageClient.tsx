"use client";

import { motion } from "framer-motion";
import { Check, ArrowLeft, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export interface ServiceTier {
  name: string;
  category: string;
  price: string;
  duration: string;
  description: string;
  features: string[];
  highlight?: boolean;
}

export const SERVICE_DATA: Record<string, ServiceTier> = {
  // Standard (Dry Hire) - 2hr, 4hr, 6hr
  standard: {
    name: "Standard (Dry Hire)",
    category: "Standard",
    price: "£40",
    duration: "2 hours",
    description: "Pro audio recording and engineer setup.",
    features: [
      "Pro Studio Audio Recording",
      "Engineer-Assisted Setup",
      "High-Quality WAV + MP3 Export",
    ],
  },
  "standard-1": {
    name: "Standard (Dry Hire)",
    category: "Standard",
    price: "£80",
    duration: "4 hours",
    description: "Pro audio recording and engineer setup.",
    features: [
      "Pro Studio Audio Recording",
      "Engineer-Assisted Setup",
      "High-Quality WAV + MP3 Export",
    ],
  },
  "standard-2": {
    name: "Standard (Dry Hire)",
    category: "Standard",
    price: "£120",
    duration: "6 hours",
    description: "Pro audio recording and engineer setup.",
    features: [
      "Pro Studio Audio Recording",
      "Engineer-Assisted Setup",
      "High-Quality WAV + MP3 Export",
    ],
  },

  // Professional - 2hr, 4hr, 6hr
  professional: {
    name: "Professional",
    category: "Professional",
    price: "£100",
    duration: "2 hours",
    description: "Edited sync-up of multiple cameras and audio.",
    features: [
      "Crisp Multi-Angle Video (2 Cameras)",
      "Studio-Grade Audio Recording",
      "Edited Sync-Up of Audio & Video",
    ],
    highlight: true,
  },
  "professional-1": {
    name: "Professional",
    category: "Professional",
    price: "£200",
    duration: "4 hours",
    description: "Edited sync-up of multiple cameras and audio.",
    features: [
      "Crisp Multi-Angle Video (2 Cameras)",
      "Studio-Grade Audio Recording",
      "Edited Sync-Up of Audio & Video",
    ],
    highlight: true,
  },
  "professional-2": {
    name: "Professional",
    category: "Professional",
    price: "£300",
    duration: "6 hours",
    description: "Edited sync-up of multiple cameras and audio.",
    features: [
      "Crisp Multi-Angle Video (2 Cameras)",
      "Studio-Grade Audio Recording",
      "Edited Sync-Up of Audio & Video",
    ],
    highlight: true,
  },

  // Commercial - 2hr, 4hr, 6hr
  commercial: {
    name: "Commercial",
    category: "Commercial",
    price: "£150",
    duration: "2 hours",
    description: "Full cinematic shoot with live camera switching.",
    features: [
      "Cinematic 3-Camera Shoot",
      "Live Camera Switching + Director",
      "Real-Time Audio Mixing & Monitoring",
    ],
  },
  "commercial-1": {
    name: "Commercial",
    category: "Commercial",
    price: "£300",
    duration: "4 hours",
    description: "Full cinematic shoot with live camera switching.",
    features: [
      "Cinematic 3-Camera Shoot",
      "Live Camera Switching + Director",
      "Real-Time Audio Mixing & Monitoring",
    ],
  },
  "commercial-2": {
    name: "Commercial",
    category: "Commercial",
    price: "£450",
    duration: "6 hours",
    description: "Full cinematic shoot with live camera switching.",
    features: [
      "Cinematic 3-Camera Shoot",
      "Live Camera Switching + Director",
      "Real-Time Audio Mixing & Monitoring",
    ],
  },

  // Dry Hire - 2hr, 4hr, 6hr
  "dry-hire": {
    name: "Dry Hire",
    category: "Dry Hire",
    price: "£40",
    duration: "2 hours",
    description: "Self-service studio access for independent creators.",
    features: [
      "Full Studio Access",
      "Use of All In-House Equipment",
      "Self-Service Setup",
    ],
  },
  "dry-hire-1": {
    name: "Dry Hire",
    category: "Dry Hire",
    price: "£80",
    duration: "4 hours",
    description: "Self-service studio access for independent creators.",
    features: [
      "Full Studio Access",
      "Use of All In-House Equipment",
      "Self-Service Setup",
    ],
  },
  "dry-hire-2": {
    name: "Dry Hire",
    category: "Dry Hire",
    price: "£120",
    duration: "6 hours",
    description: "Self-service studio access for independent creators.",
    features: [
      "Full Studio Access",
      "Use of All In-House Equipment",
      "Self-Service Setup",
    ],
  },
};

const FAQS = [
  { q: "What should I bring?", a: "Just your content and ideas. All equipment is provided." },
  { q: "How far in advance should I book?", a: "We recommend booking 48–72 hours in advance." },
  { q: "How do I receive my files?", a: "WAV and MP3 files are sent via WeTransfer within 24 hours." },
  { q: "Is there parking nearby?", a: "Yes, free street parking is available adjacent to the studio." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/5">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left gap-4"
      >
        <span className="text-sm font-semibold text-foreground">{q}</span>
        <ChevronDown size={16} className={`shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${open ? "max-h-40 pb-4" : "max-h-0"}`}>
        <p className="text-sm text-muted-foreground font-light leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

const STUDIO_IMAGE: Record<string, string> = {
  Standard: "/images/wix/0_ee66cf_25f65d503c884410b688cf6275b56bcef000.jpg",
  Professional: "/images/wix/0_ee66cf_25f65d503c884410b688cf6275b56bcef000.jpg",
  Commercial: "/images/wix/6_ee66cf_055a8558187449f3abef5ffecfe010c3~mv2.jpeg",
  "Dry Hire": "/images/wix/9_ee66cf_818a2c04b0614fa3a79e2d2dd85d659b~mv2.jpeg",
};

export default function ServicePageClient({ slug }: { slug: string }) {
  const service = SERVICE_DATA[slug];

  if (!service) {
    return null;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Link
          href="/book-online"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm mb-8"
        >
          <ArrowLeft size={16} />
          Back to all packages
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-8">
          {/* Left - Service Details */}
          <div>
            <span className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest mb-6">
              {service.category}
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
              {service.name}
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg font-light mb-8">
              {service.description}
            </p>

            <div className="mb-10">
              <span className="text-5xl sm:text-6xl font-bold text-foreground">
                {service.price}
              </span>
              <span className="text-muted-foreground text-xl ml-2">
                / {service.duration}
              </span>
            </div>

            <ul className="space-y-4 mb-10">
              {service.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-foreground/90"
                >
                  <Check
                    size={20}
                    className={`shrink-0 mt-0.5 ${service.highlight ? "text-primary" : "text-secondary"}`}
                  />
                  <span className="text-base sm:text-lg">{feature}</span>
                </li>
              ))}
            </ul>

            <a
              href={`mailto:Info@blueprintplaza.com?subject=${encodeURIComponent(`Booking Enquiry — ${service.name} (${service.duration})`)}&body=${encodeURIComponent(`Hi Blueprint Plaza,\n\nI'd like to book the ${service.name} package (${service.duration} at ${service.price}).\n\nPreferred date/time:\nAny additional info:\n\nThanks`)}`}
              className={`inline-block px-10 py-4 rounded-full font-bold uppercase tracking-wide text-sm transition-all hover:scale-105 active:scale-95 ${
                service.highlight
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-foreground text-background hover:bg-foreground/90"
              }`}
            >
              Book Now
            </a>
            <p className="text-xs text-muted-foreground mt-3 font-light">
              Opens your email client — we&apos;ll confirm your slot within 24 hours.
            </p>
          </div>

          {/* Right - Studio Image + Other Durations + FAQ */}
          <div>
            {STUDIO_IMAGE[service.category] && (
              <div className="relative mb-8 rounded-2xl overflow-hidden border border-white/5 aspect-video">
                <Image
                  src={STUDIO_IMAGE[service.category]}
                  alt={`${service.category} studio`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            )}
            <h3 className="font-heading text-xl font-bold uppercase tracking-wide mb-6 text-muted-foreground">
              Other Durations
            </h3>
            <div className="space-y-4">
              {Object.entries(SERVICE_DATA)
                .filter(
                  ([key, s]) =>
                    s.category === service.category && key !== slug
                )
                .map(([key, s]) => (
                  <Link
                    key={key}
                    href={`/service-page/${key}`}
                    className="block p-6 rounded-2xl border border-white/5 bg-card hover:bg-card/80 transition-colors group"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-heading font-bold text-lg">
                          {s.duration}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {s.description}
                        </p>
                      </div>
                      <span className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {s.price}
                      </span>
                    </div>
                  </Link>
                ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl bg-primary/10 border border-primary/20">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Every commercial booking directly funds our youth community
                programmes. Thank you for supporting Blueprint Plaza LDN.
              </p>
            </div>

            <div className="mt-10">
              <h3 className="font-heading text-xl font-bold uppercase tracking-wide mb-2 text-muted-foreground">
                FAQs
              </h3>
              {FAQS.map((faq) => (
                <FAQItem key={faq.q} {...faq} />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
