"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Showcase } from "@/components/sections/Showcase";
import Link from "next/link";

export default function BookOnlineClient() {
  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-white/20 text-white border border-white/30 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
            Studio Rates
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
            Book Online.
          </h1>
          <p className="text-base sm:text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto">
            Choose the right setup for your next project. Every commercial booking directly funds our youth community programmes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Standard Tier */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-background text-foreground rounded-3xl p-5 sm:p-8 border border-white/5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl font-heading font-bold uppercase mb-2">Standard (Dry Hire)</h3>
              <p className="text-muted-foreground text-sm font-light mb-6">Pro audio recording and engineer setup.</p>
              <div className="mb-8">
                <span className="text-4xl font-bold">£40</span>
                <span className="text-muted-foreground"> / 2 hr</span>
                <div className="text-sm font-light text-muted-foreground mt-2">
                  Also available: 4 hr (£80) or 6 hr (£120)
                </div>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-foreground/80">
                <li className="flex items-start gap-3"><Check size={18} className="text-secondary shrink-0" /> Pro Studio Audio Recording</li>
                <li className="flex items-start gap-3"><Check size={18} className="text-secondary shrink-0" /> Engineer-Assisted Setup</li>
                <li className="flex items-start gap-3"><Check size={18} className="text-secondary shrink-0" /> High-Quality WAV + MP3 Export</li>
              </ul>
            </div>
            <Link href="/service-page/standard" className="w-full py-4 rounded-full border border-border hover:bg-muted transition-colors font-bold uppercase tracking-wide text-sm text-center block">
              Book Standard
            </Link>
          </motion.div>

          {/* Professional Tier */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-foreground text-background transform md:-translate-y-4 rounded-3xl p-5 sm:p-8 border border-white/10 shadow-2xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-3 bg-secondary text-secondary-foreground text-[11px] font-bold uppercase tracking-widest rounded-bl-3xl">Most Popular</div>
            <div>
              <h3 className="text-2xl font-heading font-bold uppercase mb-2 text-glow">Professional</h3>
              <p className="opacity-80 text-sm font-light mb-6">Edited sync-up of multiple cameras and audio.</p>
              <div className="mb-8">
                <span className="text-4xl font-bold">£100</span>
                <span className="opacity-80"> / 2 hr</span>
                <div className="text-sm font-light opacity-80 mt-2">
                  Also available: 4 hr (£200) or 6 hr (£300)
                </div>
              </div>
              <ul className="space-y-3 mb-8 text-sm opacity-90">
                <li className="flex items-start gap-3"><Check size={18} className="text-primary shrink-0" /> Crisp Multi-Angle Video (2 Cameras)</li>
                <li className="flex items-start gap-3"><Check size={18} className="text-primary shrink-0" /> Studio-Grade Audio Recording</li>
                <li className="flex items-start gap-3"><Check size={18} className="text-primary shrink-0" /> Edited Sync-Up of Audio & Video</li>
              </ul>
            </div>
            <Link href="/service-page/professional" className="w-full py-4 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-bold uppercase tracking-wide text-sm flex items-center justify-center gap-2">
              Book Professional <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Commercial Tier */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-background text-foreground rounded-3xl p-5 sm:p-8 border border-white/5 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl font-heading font-bold uppercase mb-2">Commercial</h3>
              <p className="text-muted-foreground text-sm font-light mb-6">Full cinematic shoot with live camera switching.</p>
              <div className="mb-8">
                <span className="text-4xl font-bold">£150</span>
                <span className="text-muted-foreground"> / 2 hr</span>
                <div className="text-sm font-light text-muted-foreground mt-2">
                  Also available: 4 hr (£300) or 6 hr (£450)
                </div>
              </div>
              <ul className="space-y-3 mb-8 text-sm text-foreground/80">
                <li className="flex items-start gap-3"><Check size={18} className="text-secondary shrink-0" /> Cinematic 3-Camera Shoot</li>
                <li className="flex items-start gap-3"><Check size={18} className="text-secondary shrink-0" /> Live Camera Switching + Director</li>
                <li className="flex items-start gap-3"><Check size={18} className="text-secondary shrink-0" /> Real-Time Audio Mixing & Monitoring</li>
              </ul>
            </div>
            <Link href="/service-page/commercial" className="w-full py-4 rounded-full border border-border hover:bg-muted transition-colors font-bold uppercase tracking-wide text-sm text-center block">
              Book Commercial
            </Link>
          </motion.div>

        </div>
      </div>

      {/* Visual Proof of the Studios before booking */}
      <div className="mt-24 bg-background">
        <Showcase />
      </div>
    </div>
  );
}
