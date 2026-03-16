"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  badge?: string;
  title: string;
  titleAccent?: string;
  description?: string;
  accentColor?: "primary" | "secondary";
}

export function PageHero({ badge, title, titleAccent, description, accentColor = "primary" }: PageHeroProps) {
  const badgeClass = accentColor === "secondary"
    ? "bg-secondary/20 text-secondary border-secondary/30"
    : "bg-primary/20 text-primary border-primary/30";

  const accentTextClass = accentColor === "secondary" ? "text-secondary" : "text-primary";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mb-16"
    >
      {badge && (
        <span className={`inline-block py-1.5 px-4 rounded-full border text-xs font-bold uppercase tracking-widest mb-6 ${badgeClass}`}>
          {badge}
        </span>
      )}
      <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-tighter leading-none">
        {title}
        {titleAccent && (
          <>
            {" "}
            <span className={accentTextClass}>{titleAccent}</span>
          </>
        )}
      </h1>
      {description && (
        <p className="text-base sm:text-lg text-muted-foreground font-light max-w-2xl mt-6 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
