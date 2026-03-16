"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PlazaHubClient() {
  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-[350px] h-[350px] bg-primary/10 blur-[80px] rounded-full mix-blend-overlay pointer-events-none -z-10" />

      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold uppercase tracking-tighter mb-8 text-glow text-primary">
            PLAZA HUB
          </h1>

          <div className="space-y-4 sm:space-y-6 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-light max-w-2xl">
            <p>
              Plaza Hub is the creative heartbeat of Blueprint Plaza. It is a space where media, arts, and culture collide, giving young people the chance to explore their talents and bring their ideas to life.
            </p>
            <p>
              From podcasting and digital media to visual arts and creative workshops, Plaza Hub provides the resources and inspiration for the next generation of storytellers, creators, and innovators. Our mission is to equip young people with the tools and confidence to express themselves, build portfolios, and step into the creative industries.
            </p>
            <p className="font-bold text-foreground">
              Plaza Hub is more than a project — it is a movement for young voices, ideas, and creativity to flourish on a bigger stage.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Link
              href="/book-online"
              className="group inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-primary/90 transition-all hover:scale-105 active:scale-95"
            >
              Book Studio <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-foreground px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-white/5 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4 aspect-square"
        >
          {[
            "/images/wix/16_ee66cf_04c5757ce67d434b93272adee583f34e~mv2.jpg",
            "/images/wix/24_ee66cf_bfb81a4e9f0d4cfda8b040dccc137a3c~mv2.jpeg",
            "/images/wix/12_ee66cf_323c17aee4da4dcc9774cef178a93031~mv2.jpg",
            "/images/wix/2_ee66cf_58f4eaacb6d04764a54e89714da386cb~mv2.jpeg"
          ].map((src, idx) => (
            <div key={idx} className="rounded-2xl overflow-hidden glass border border-white/10 relative aspect-square">
              <Image
                src={src}
                alt={`Plaza Hub Studio ${idx + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
