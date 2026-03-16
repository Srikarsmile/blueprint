"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PlazaAudioClient() {
  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-[350px] h-[350px] bg-secondary/10 blur-[80px] rounded-full mix-blend-overlay pointer-events-none -z-10" />

      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-xs font-bold uppercase tracking-widest mb-6">
            Community & Media Development Programme
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold uppercase tracking-tighter mb-8 text-glow text-secondary">
            PLAZA AUDIO
          </h1>

          <div className="space-y-4 sm:space-y-6 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
            <p>
              Plaza Audio is the sound of Blueprint Plaza, a dedicated space where music, creativity, and community come together. Based in South London, we provide young people with access to professional-standard recording studios, top-tier equipment, and the guidance needed to unlock their full potential in music.
            </p>
            <p>
              From recording tracks and producing beats to learning the ins and outs of sound engineering, Plaza Audio is more than a studio. It is a launchpad for future talent. We work with aspiring artists, producers, and DJs to develop skills, create high-quality music, and connect with audiences.
            </p>
            <p>
              Whether you are stepping into the booth for the first time, levelling up your production skills, or ready to showcase your sound to the world, Plaza Audio gives you the tools and support to make it happen. Our goal is simple: to amplify the voices of young people and turn passion into progress.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <Link
              href="/book-online"
              className="group inline-flex items-center justify-center gap-2 bg-secondary text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-secondary/90 transition-all hover:scale-105 active:scale-95"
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
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-16 max-w-5xl"
        >
          {[
            "/images/wix/13_ee66cf_816eec0bb92b46c482e326922e296563~mv2.jpg",
            "/images/wix/6_ee66cf_055a8558187449f3abef5ffecfe010c3~mv2.jpeg",
            "/images/wix/ee66cf_32db757b98fa4c7191f810ff5d401d5b~mv2.png",
            "/images/wix/15_ee66cf_1f71f55bd3754e3f9ef09a22ea22c6d5~mv2.jpg"
          ].map((src, idx) => (
            <div key={idx} className="rounded-2xl overflow-hidden glass border border-white/5 relative aspect-video">
              <Image
                src={src}
                alt={`Plaza Audio Session ${idx + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
