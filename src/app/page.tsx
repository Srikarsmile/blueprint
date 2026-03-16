import { Hero } from "@/components/sections/Hero";
import { Mission } from "@/components/sections/Mission";
import { Services } from "@/components/sections/Services";
import { Studios } from "@/components/sections/Studios";
import { Showcase } from "@/components/sections/Showcase";
import { Contact } from "@/components/sections/Contact";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

const STATS = [
  { num: "500+", label: "Creators Supported" },
  { num: "3", label: "Unique Studios" },
  { num: "10K+", label: "Hours Produced" },
  { num: "Est. 2024", label: "West Norwood, London" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Stats Strip */}
      <section className="bg-card border-y border-border relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="font-heading text-3xl md:text-4xl font-bold text-primary leading-none">{stat.num}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Mission />
      <Services />

      {/* Studio Showcases - The Blueprint, The Batcave, Metropolis */}
      <Studios />

      {/* Official Photo Showcase */}
      <Showcase />

      {/* Pricing / Booking Section */}
      <section className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden" id="book">
        {/* Artistic Background blob */}
        <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-white/10 blur-[120px] rounded-full mix-blend-overlay pointer-events-none" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="mb-16 text-center">
            <h2 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
              Book Your Studio.
            </h2>
            <p className="text-base sm:text-lg md:text-xl font-light opacity-90 max-w-2xl mx-auto">
              Choose the right setup for your next project. Every commercial booking directly funds our youth community programmes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

            {/* Standard Tier */}
            <div className="bg-background text-foreground rounded-3xl p-5 sm:p-8 border border-white/5 flex flex-col justify-between">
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
              <MagneticButton>
                <Link href="/service-page/standard" className="w-full py-4 rounded-full border border-border hover:bg-muted transition-colors font-bold uppercase tracking-wide text-sm text-center block">
                  Book Standard
                </Link>
              </MagneticButton>
            </div>

            {/* Professional Tier */}
            <div className="transform md:-translate-y-4 gradient-border rounded-3xl relative ring-1 ring-primary/20 md:ring-0" style={{ boxShadow: "0 0 60px rgba(233,30,99,0.25), 0 0 120px rgba(0,174,239,0.15)" }}>
            <div className="bg-foreground text-background rounded-[calc(1.5rem-1px)] p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden h-full">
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
              <MagneticButton>
                <Link href="/service-page/professional" className="w-full py-4 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-bold uppercase tracking-wide text-sm flex items-center justify-center gap-2">
                  Book Professional <ArrowRight size={16} />
                </Link>
              </MagneticButton>
            </div>
            </div>

            {/* Commercial Tier */}
            <div className="bg-background text-foreground rounded-3xl p-5 sm:p-8 border border-white/5 flex flex-col justify-between">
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
              <MagneticButton>
                <Link href="/service-page/commercial" className="w-full py-4 rounded-full border border-border hover:bg-muted transition-colors font-bold uppercase tracking-wide text-sm text-center block">
                  Book Commercial
                </Link>
              </MagneticButton>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <Contact />
    </>
  );
}
