"use client";

import Link from "next/link";
import { Instagram, Facebook, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link href="/" className="inline-block focus-visible">
              <img src="/images/logo.svg" alt="Blueprint Plaza LDN Logo" className="h-12 w-auto object-contain" width={120} height={48} />
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              At Blueprint Plaza LDN, we harness the power of sport and creativity to build futures, blending professional media spaces with youth development and community action. <br className="my-2" /> Registered Charity Number: 1214824.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-6">
            <h4 className="font-heading font-semibold text-foreground uppercase tracking-wider text-sm">
              Explore
            </h4>
            <ul className="space-y-4">
              <li><Link href="/#studios" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Studios</Link></li>
              <li><Link href="/ventures" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Ventures</Link></li>
              <li><Link href="/partnerships" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Partnerships</Link></li>
              <li><Link href="/safeguarding-and-policies" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Safeguarding</Link></li>
              <li><Link href="/book-online" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Book Online</Link></li>
              <li><Link href="/testimonials" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Testimonials</Link></li>
              <li><Link href="/#contact" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Contact</Link></li>
            </ul>
          </div>

          {/* Initiatives (New Column) */}
          <div className="space-y-6">
            <h4 className="font-heading font-semibold text-foreground uppercase tracking-wider text-sm">
              Initiatives
            </h4>
            <ul className="space-y-4">
              <li><Link href="/plaza-audio" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Plaza Audio</Link></li>
              <li><Link href="/plaza-hub" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Plaza Hub</Link></li>
              <li><Link href="/plaza-lab" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Plaza Lab</Link></li>
              <li><Link href="/ballers-club" className="text-muted-foreground hover:text-primary transition-colors text-sm focus-visible">Ballers Club</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="font-heading font-semibold text-foreground uppercase tracking-wider text-sm">
              Connect
            </h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary" />
                <a href="mailto:Info@blueprintplaza.com" className="hover:text-primary transition-colors focus-visible">
                  Info@blueprintplaza.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-1 shrink-0" />
                <span>South London<br/>United Kingdom</span>
              </li>
            </ul>
            <div className="flex items-center gap-4 pt-4">
              <a href="https://www.instagram.com/blueprintplazaldn" target="_blank" rel="noopener noreferrer" className="p-3 bg-muted rounded-full hover:bg-primary hover:text-primary-foreground transition-all focus-visible" aria-label="Instagram">
                <Instagram size={18} />
              </a>
              <a href="https://www.facebook.com/share/1GSF7bTrj9/" target="_blank" rel="noopener noreferrer" className="p-3 bg-muted rounded-full hover:bg-primary hover:text-primary-foreground transition-all focus-visible" aria-label="Facebook">
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Blueprint Plaza. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-foreground transition-colors focus-visible">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-foreground transition-colors focus-visible">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
