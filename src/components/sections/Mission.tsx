"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Mission() {
  return (
    <section className="relative py-32 md:py-48 bg-background overflow-hidden" id="mission">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 relative z-10"
          >
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tighter text-glow mb-6 overflow-hidden">
              <motion.span
                className="block"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                Empowering
              </motion.span>
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-pink-400 to-secondary inline-block"
                initial={{ opacity: 0, y: 50, skewX: -8 }}
                whileInView={{ opacity: 1, y: 0, skewX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                Creators
              </motion.span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-light mb-4 max-w-md">
              Blueprint Plaza LDN is a charitable media production company and creative hub based in South London. Our mission is to uplift and empower communities by providing access to high-quality studio spaces, industry-relevant resources, and creative opportunities—all within one of the most uniquely designed media environments in the city.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-light mb-4 max-w-md">
              We specialise in supporting young people and underrepresented voices through affordable media training, content creation workshops, and community-led initiatives. Alongside our charitable work, we also offer our fully equipped studios for commercial hire, providing flexible, professional production spaces for filmmakers, podcasters, artists, and businesses.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-light mb-8 max-w-md">
              Whether you&apos;re an aspiring content creator or an established brand, Blueprint Plaza LDN is a place where creativity meets community. Every booking and partnership helps fund our mission, creating a cycle of opportunity and impact.
            </p>
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="text-xs uppercase tracking-widest font-bold text-primary">Our Mission</span>
            </div>
          </motion.div>

          <div className="md:col-span-7 relative h-[300px] sm:h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden glass group">
            <motion.div
              className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay z-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            />
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.2, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src="/images/ai/podcast_microphone_glow.png"
                alt="Blueprint Plaza Recording Studio"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out"
              />
            </motion.div>

            {/* Floating stats card */}
            <motion.div
              className="absolute bottom-4 left-4 sm:bottom-8 sm:left-8 z-20 glass p-4 sm:p-6 rounded-2xl border border-white/10 max-w-xs backdrop-blur-xl"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <h3 className="text-4xl font-heading font-bold text-foreground mb-1">500+</h3>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Creators Supported</p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
