"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const PARTNERS = [
  {
    name: "Nike",
    category: "Sports",
    initials: "N",
    color: "#FFFFFF",
    bg: "rgba(255,255,255,0.08)",
    border: "rgba(255,255,255,0.15)",
    description: "Providing kit, equipment sponsorship, and brand support for Blueprint's sporting programmes and events.",
    href: "https://nike.com",
    logo: "/images/partners/nike.svg",
    logoBg: "#111111",
  },
  {
    name: "Unique Sports Group",
    category: "Sports",
    initials: "US",
    color: "#E91E63",
    bg: "rgba(233,30,99,0.12)",
    border: "rgba(233,30,99,0.25)",
    description: "Sports management partner supporting athlete development pathways and community engagement across South London.",
    href: "https://uniquesportsgroup.com",
    logo: null,
    logoBg: "rgba(233,30,99,0.12)",
  },
  {
    name: "Crystal Palace CT",
    category: "Community",
    initials: "CP",
    color: "#E91E63",
    bg: "rgba(233,30,99,0.12)",
    border: "rgba(233,30,99,0.25)",
    description: "Joint community outreach, youth development pathways, and shared programming across South London.",
    href: "https://cpfc.co.uk/community",
    logo: null,
    logoBg: "rgba(233,30,99,0.12)",
  },
  {
    name: "Spotify",
    category: "Music",
    initials: "S",
    color: "#1ED760",
    bg: "rgba(30,215,96,0.12)",
    border: "rgba(30,215,96,0.25)",
    description: "Supporting emerging artists from our community with distribution, playlist placement, and creator resources.",
    href: "https://spotify.com",
    logo: "/images/partners/spotify.svg",
    logoBg: "rgba(30,215,96,0.12)",
  },
  {
    name: "Apple Music",
    category: "Music",
    initials: "AM",
    color: "#FC3C4A",
    bg: "rgba(252,60,74,0.12)",
    border: "rgba(252,60,74,0.25)",
    description: "Artist spotlight features and distribution support for creators coming out of Plaza Audio sessions.",
    href: "https://music.apple.com",
    logo: "/images/partners/apple-music.svg",
    logoBg: "rgba(252,60,74,0.12)",
  },
  {
    name: "Croydon Council",
    category: "Government",
    initials: "CC",
    color: "#00AEEF",
    bg: "rgba(0,174,239,0.12)",
    border: "rgba(0,174,239,0.25)",
    description: "Local authority partner funding charitable initiatives, safeguarding compliance, and community-led grants.",
    href: "https://croydon.gov.uk",
    logo: null,
    logoBg: "rgba(0,174,239,0.12)",
  },
  {
    name: "Shopify",
    category: "Tech",
    initials: "SH",
    color: "#95BF47",
    bg: "rgba(149,191,71,0.12)",
    border: "rgba(149,191,71,0.25)",
    description: "Enabling creator-led merchandise, merch drops, and e-commerce tools for Blueprint's community brands.",
    href: "https://shopify.com",
    logo: "/images/partners/shopify.svg",
    logoBg: "rgba(149,191,71,0.12)",
  },
];

const CATEGORIES = ["All", "Sports", "Music", "Community", "Government", "Tech"];

type Partner = typeof PARTNERS[number];

function InitialsTile({ partner }: { partner: Partner }) {
  return (
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center font-heading text-sm font-bold shrink-0"
      style={{ background: partner.bg, border: `1px solid ${partner.border}`, color: partner.color }}
    >
      {partner.initials}
    </div>
  );
}

function PartnerLogo({ partner }: { partner: Partner }) {
  const [failed, setFailed] = useState(false);

  if (!partner.logo || failed) {
    return <InitialsTile partner={partner} />;
  }

  return (
    <div
      className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 overflow-hidden p-2"
      style={{ background: partner.logoBg, border: `1px solid ${partner.border}` }}
    >
      <Image
        src={partner.logo}
        alt={partner.name}
        width={32}
        height={32}
        className="object-contain w-full h-full"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export default function PartnershipsClient() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? PARTNERS : PARTNERS.filter((p) => p.category === active);

  return (
    <div className="min-h-screen pt-32 pb-24 container mx-auto px-6 md:px-12">
      {/* Hero */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest mb-6">
          Community Supported
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-6">
          Our Partners.
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground font-light max-w-xl mx-auto leading-relaxed">
          Blueprint Plaza collaborates with London&apos;s most exciting brands and organisations to empower the next generation.
        </p>
      </motion.div>

      {/* Filter chips */}
      <motion.div
        className="flex flex-wrap gap-2 justify-center mb-12"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              active === cat
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Partner cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((partner) => (
            <motion.div
              key={partner.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-card border border-white/5 rounded-2xl p-6 flex flex-col gap-4 hover:border-white/10 transition-colors"
            >
              <PartnerLogo partner={partner} />

              <div className="flex flex-col gap-2">
                <span className="font-heading text-lg font-bold uppercase tracking-tight text-foreground">
                  {partner.name}
                </span>
                <span
                  className="text-[11px] font-bold uppercase tracking-widest w-fit px-2 py-0.5 rounded-full"
                  style={{ color: partner.color, background: partner.bg, border: `1px solid ${partner.border}` }}
                >
                  {partner.category}
                </span>
              </div>

              <p className="text-sm text-muted-foreground font-light leading-relaxed flex-1">
                {partner.description}
              </p>

              <a
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-wider transition-colors mt-auto hover:opacity-70"
                style={{ color: partner.color }}
              >
                Visit Partner →
              </a>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Become a Partner CTA */}
      <motion.div
        className="mt-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="gradient-border rounded-3xl">
          <div className="bg-card rounded-[calc(1.5rem-1px)] p-10 sm:p-14 text-center flex flex-col items-center gap-6">
            <span className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest">
              Work With Us
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter max-w-xl">
              Become a Partner
            </h2>
            <p className="text-muted-foreground font-light max-w-md leading-relaxed">
              Join the growing network of brands and organisations supporting Blueprint Plaza LDN. Together we&apos;re building the creative future of South London.
            </p>
            <a
              href="/#contact"
              className="inline-block px-10 py-4 rounded-full bg-primary text-primary-foreground font-bold uppercase tracking-wide text-sm hover:bg-primary/90 transition-colors"
            >
              Get in Touch →
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
