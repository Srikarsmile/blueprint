"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function VenturesClient() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest mb-6">
          About Us
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-8 text-glow">
          Our Ventures.
        </h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 text-muted-foreground leading-relaxed text-base sm:text-lg"
        >
          <p>
            Formerly known as <strong className="text-foreground">Ballers Club</strong>, Blueprint Plaza LDN has evolved into a thriving charitable media production company and creative hub.
          </p>
          <p>
            We run charitable programmes designed to offer safe spaces, mentoring, and positive alternatives to young people at risk. Our ventures span across music production, podcasting, content creation, fashion design, and live events.
          </p>
          <p>
            One of our flagship projects was a youth-led documentary exploring knife crime in London, empowering young voices to tell their own stories and spark meaningful community dialogue.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full"
        >
          {[
            "/images/wix/21_ee66cf_833cae5dbbe64997b6ef6dcfc86ded00~mv2.jpg",
            "/images/wix/18_ee66cf_69668aa04c244ed2af7e643a3d282037~mv2.jpeg",
            "/images/wix/3_ee66cf_4e9cda0cc7f94e4c81def788bb5488c6~mv2.jpeg",
            "/images/wix/23_ee66cf_a573bfc56a764117bfa10d9432fa2c08~mv2.jpg"
          ].map((src, idx) => (
            <div key={idx} className="rounded-2xl overflow-hidden glass border border-white/5 relative aspect-square">
              <Image
                src={src}
                alt={`Blueprint Plaza Ventures ${idx + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent pointer-events-none" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
