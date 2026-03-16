"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PlazaLabClient() {
  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 md:px-12 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 border border-white/20 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md text-foreground">
            Community & Media Development Programme
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold uppercase tracking-tighter mb-8 drop-shadow-xl">
            PLAZA LAB
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground leading-relaxed font-light mb-16">
            At Blueprint Plaza LDN, we believe in nurturing creative potential and uplifting voices within our community. Our unique initiative offers discounted or free studio time to selected creators in exchange for active participation in a collaborative growth plan.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16"
        >
          {[
            "/images/wix/8_97d0fb_884695a109a8496d84dc4518099f131b~mv2.jpg",
            "/images/wix/19_ee66cf_df77d463341d404d9d39e9e17d96e7e9~mv2.jpeg",
            "/images/wix/9_ee66cf_818a2c04b0614fa3a79e2d2dd85d659b~mv2.jpeg"
          ].map((src, idx) => (
            <div key={idx} className="rounded-2xl overflow-hidden glass border border-white/5 relative aspect-square md:aspect-video">
              <Image
                src={src}
                alt={`Plaza Lab Preview ${idx + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-card border border-white/5 p-5 sm:p-8 rounded-3xl"
          >
            <h3 className="font-heading text-2xl font-bold uppercase mb-6 text-secondary">What We Offer</h3>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li className="flex gap-3 items-start"><Check className="text-secondary shrink-0" size={18} /> Access to professional podcast recording studio and equipment</li>
              <li className="flex gap-3 items-start"><Check className="text-secondary shrink-0" size={18} /> Opportunities to collaborate with other creatives and industry experts</li>
              <li className="flex gap-3 items-start"><Check className="text-secondary shrink-0" size={18} /> Professional training and workshops in media and production</li>
              <li className="flex gap-3 items-start"><Check className="text-secondary shrink-0" size={18} /> Access to post-production support (editing, sound design, publishing)</li>
              <li className="flex gap-3 items-start"><Check className="text-secondary shrink-0" size={18} /> Promotion of your podcast via our social platforms and network</li>
              <li className="flex gap-3 items-start"><Check className="text-secondary shrink-0" size={18} /> Opportunities to be featured at Blueprint Plaza events or showcases</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-primary/5 text-foreground border border-primary/20 p-5 sm:p-8 rounded-3xl"
          >
            <h3 className="font-heading text-2xl font-bold uppercase mb-6 text-primary">What You Provide</h3>
            <ul className="space-y-4 text-sm font-light">
              <li className="flex gap-3 items-start"><Check className="text-primary shrink-0" size={18} /> Consistent commitment to producing high-quality content</li>
              <li className="flex gap-3 items-start"><Check className="text-primary shrink-0" size={18} /> Credit to Blueprint Plaza LDN as your recording home</li>
              <li className="flex gap-3 items-start"><Check className="text-primary shrink-0" size={18} /> Willingness to share your journey (testimonials, BTS content)</li>
              <li className="flex gap-3 items-start"><Check className="text-primary shrink-0" size={18} /> Participation in optional community-focused workshops</li>
            </ul>
          </motion.div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-12 justify-center">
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
      </div>
    </div>
  );
}
