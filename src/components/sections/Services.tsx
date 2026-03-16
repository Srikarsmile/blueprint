"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { Mic, Video, Users, MonitorPlay, Settings, Radio } from "lucide-react";
import Image from "next/image";

const SERVICES = [
  {
    title: "Studio Hire",
    description: "Uniquely designed, fully equipped studios available for filming, recording, photography, and podcasting.",
    icon: <Video size={32} className="text-primary" />,
    colSpan: "md:col-span-8",
    image: "/images/wix/3_ee66cf_4e9cda0cc7f94e4c81def788bb5488c6~mv2.jpeg"
  },
  {
    title: "Streaming Spaces",
    description: "Custom-built areas for high-quality live streaming, virtual events, content creation, and broadcasts.",
    icon: <Radio size={32} className="text-secondary" />,
    colSpan: "md:col-span-4",
    bg: "bg-secondary/10"
  },
  {
    title: "Community Programmes",
    description: "Engaging workshops and structured training sessions that empower young people with real media skills and opportunities.",
    icon: <Users size={32} className="text-primary" />,
    colSpan: "md:col-span-4",
    bg: "bg-primary/10"
  },
  {
    title: "Editing & Post Production",
    description: "Access to industry-standard software and workstations for editing, sound mixing, colour correction, and full post-production support.",
    icon: <MonitorPlay size={32} className="text-secondary" />,
    colSpan: "md:col-span-8",
    image: "/images/wix/19_ee66cf_df77d463341d404d9d39e9e17d96e7e9~mv2.jpeg"
  },
  {
    title: "Creative Development",
    description: "Support with idea generation, pre-production planning, scriptwriting, and creative mentorship to bring visions to life.",
    icon: <Settings size={32} className="text-primary" />,
    colSpan: "md:col-span-6",
    bg: "bg-card"
  },
  {
    title: "Live DJ Sets",
    description: "A platform for DJs and music creatives to perform, stream, and build their brand in a professional, community-driven environment.",
    icon: <Mic size={32} className="text-secondary" />,
    colSpan: "md:col-span-6",
    bg: "bg-primary/5"
  }
];

function TiltCard({
  children,
  className,
  index,
}: {
  children: React.ReactNode;
  className?: string;
  index: number;
}) {
  const cachedRect = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 40 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 200, damping: 40 });
  const glowOpacity = useSpring(useMotionValue(0), { stiffness: 200, damping: 35 });

  return (
    <motion.div
      className={`${className} relative rounded-3xl overflow-hidden group cursor-pointer focus-visible outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2`}
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={shouldReduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      onMouseEnter={(e) => {
        cachedRect.current = e.currentTarget.getBoundingClientRect();
      }}
      onMouseMove={(e) => {
        if (shouldReduceMotion) return;
        const rect = cachedRect.current;
        if (!rect) return;
        if (rafRef.current !== null) return;
        rafRef.current = requestAnimationFrame(() => {
          x.set((e.clientX - rect.left) / rect.width - 0.5);
          y.set((e.clientY - rect.top) / rect.height - 0.5);
          glowOpacity.set(1);
          rafRef.current = null;
        });
      }}
      onMouseLeave={() => {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        cachedRect.current = null;
        x.set(0);
        y.set(0);
        glowOpacity.set(0);
      }}
      tabIndex={0}
    >
      {children}
    </motion.div>
  );
}

export function Services() {
  return (
    <section className="py-24 bg-background relative" id="studios">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tighter">
              This is <br />
              <span className="text-primary">What We Do.</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[240px] sm:auto-rows-[280px] md:auto-rows-[320px]">
          {SERVICES.map((service, index) => (
            <TiltCard
              key={service.title}
              className={service.colSpan}
              index={index}
            >
              {service.image ? (
                <>
                  <div className="absolute inset-0 bg-background/50 group-hover:bg-background/30 transition-colors duration-500 z-10" />
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 66vw"
                    className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-out"
                  />
                </>
              ) : (
                <div className={`absolute inset-0 ${service.bg} border border-white/5 transition-colors duration-500 group-hover:bg-white/10`} />
              )}

              <div className="absolute inset-0 z-20 p-5 sm:p-8 flex flex-col justify-between">
                {/* Large background number for editorial depth */}
                <span className="absolute top-4 left-5 sm:top-6 sm:left-8 font-heading text-8xl font-bold text-white/5 leading-none select-none pointer-events-none z-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="w-16 h-16 rounded-full glass flex items-center justify-center bg-background/50 backdrop-blur-md self-end group-hover:scale-110 transition-transform duration-500 border border-white/10 relative z-10">
                  {service.icon}
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-heading font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-foreground/80 text-sm font-light leading-relaxed max-w-sm">{service.description}</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
