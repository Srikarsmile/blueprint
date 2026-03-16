"use client";

import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    quote: "Blueprint Plaza completely changed how I approach my music. The Batcave is incredible — proper studio quality but they actually care about you as an artist, not just a booking number.",
    name: "Jordan Mitchell",
    programme: "Plaza Audio",
    initials: "JM",
    color: "primary" as const,
    featured: true,
  },
  {
    quote: "We recorded our whole podcast series at The Blueprint. The setup is professional, the team are supportive, and the vibe just makes you want to create. Genuinely world-class for South London.",
    name: "Aisha Summers",
    programme: "Plaza Hub",
    initials: "AS",
    color: "secondary" as const,
  },
  {
    quote: "Ballers Club gave me structure and mentorship at a time when I really needed it. The coaches don't just teach football — they invest in you as a person. Changed my life, genuinely.",
    name: "Theo Kamara",
    programme: "Ballers Club",
    initials: "TK",
    color: "primary" as const,
  },
  {
    quote: "Plaza Lab gave me discounted studio time when I couldn't afford it anywhere else. That access literally launched my career. I went from bedroom producer to signed artist in 18 months.",
    name: "Renée Baptiste",
    programme: "Plaza Lab",
    initials: "RB",
    color: "secondary" as const,
  },
  {
    quote: "We booked The Blueprint for a full commercial shoot with three cameras. The team handled everything seamlessly — direction, sound, vision switching. Delivered above and beyond expectations.",
    name: "Daniel Park",
    programme: "Commercial Hire",
    initials: "DP",
    color: "primary" as const,
  },
  {
    quote: "The team genuinely care about the community. It's not just a studio rental — it's a creative family. Every visit feels inspiring. The space itself is unlike anything else in South London.",
    name: "Layla Ndoye",
    programme: "Studio Hire",
    initials: "LN",
    color: "secondary" as const,
  },
];

const accentClass = {
  primary: { text: "text-primary", bg: "bg-primary/15 border-primary/30", quote: "text-primary" },
  secondary: { text: "text-secondary", bg: "bg-secondary/15 border-secondary/30", quote: "text-secondary" },
};

export default function TestimonialsClient() {
  return (
    <div className="min-h-screen pt-32 pb-24 container mx-auto px-6 md:px-12">
      {/* Hero */}
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-xs font-bold uppercase tracking-widest mb-6">
          Community Voices
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tighter mb-6">
          What Creators Say.
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground font-light max-w-xl mx-auto leading-relaxed">
          Real voices from the Blueprint Plaza community — artists, podcasters, and creators who've built here.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => {
          const colors = accentClass[t.color];
          return (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col gap-5 rounded-3xl p-6 sm:p-8 ${
                t.featured
                  ? "gradient-border"
                  : "bg-card border border-white/5"
              }`}
            >
              {t.featured ? (
                <div className="flex flex-col gap-5 bg-card rounded-[calc(1.5rem-1px)] p-6 sm:p-8 h-full">
                  <CardContent t={t} colors={colors} />
                </div>
              ) : (
                <CardContent t={t} colors={colors} />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function CardContent({
  t,
  colors,
}: {
  t: (typeof TESTIMONIALS)[number];
  colors: { text: string; bg: string; quote: string };
}) {
  return (
    <>
      <div className={`font-heading text-6xl font-bold leading-none opacity-50 ${colors.quote}`}>&ldquo;</div>
      <p className="text-sm sm:text-base text-foreground/90 font-light leading-relaxed italic flex-1">{t.quote}</p>
      <div className="flex items-center gap-3 pt-2">
        <div className={`w-11 h-11 rounded-full border flex items-center justify-center shrink-0 font-heading text-sm font-bold ${colors.bg} ${colors.text}`}>
          {t.initials}
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{t.name}</p>
          <p className={`text-xs font-bold uppercase tracking-widest ${colors.text}`}>{t.programme}</p>
        </div>
      </div>
    </>
  );
}
