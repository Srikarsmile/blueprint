"use client";

import { motion } from "framer-motion";
import { useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Users, Trophy, Heart } from "lucide-react";

const PILLARS = [
  { icon: Users, label: "Mentorship", desc: "1-on-1 coaching from experienced mentors who invest in your growth." },
  { icon: Trophy, label: "Sport", desc: "Structured football and fitness sessions every week in South London." },
  { icon: Heart, label: "Community", desc: "A safe space where young people belong, connect, and thrive." },
];

export default function BallersClubClient() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("bc-email") as HTMLInputElement).value;
    const phone = (form.elements.namedItem("bc-phone") as HTMLInputElement).value;
    const message = (form.elements.namedItem("bc-message") as HTMLTextAreaElement).value;

    setIsPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Ballers Club Enquiry", email, phone, message }),
      });
      if (!res.ok) throw new Error("Failed to send");
      toast.success("Enquiry sent!", { description: "We'll be in touch about Ballers Club soon." });
      formRef.current?.reset();
    } catch {
      toast.error("Something went wrong", { description: "Please try again or email us directly." });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className="min-h-screen pt-32 pb-24 container mx-auto px-6 md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest mb-6">
          Plaza Ventures
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tighter mb-4">
          Ballers Club
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground font-light max-w-2xl mb-4 leading-relaxed">
          Ballers Club is Blueprint Plaza's youth sport and mentoring programme — giving young people in South London the structure, support, and inspiration they need to thrive.
        </p>
        <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-xs font-bold uppercase tracking-widest mb-16">
          Launching Soon
        </div>
      </motion.div>

      {/* Pillars */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {PILLARS.map(({ icon: Icon, label, desc }) => (
          <div key={label} className="bg-card border border-white/5 rounded-3xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Icon size={22} className="text-primary" />
            </div>
            <h3 className="font-heading text-xl font-bold uppercase tracking-tight">{label}</h3>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">{desc}</p>
          </div>
        ))}
      </motion.div>

      {/* Interest form */}
      <div className="max-w-lg">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-tighter mb-2">Register Interest</h2>
        <p className="text-sm text-muted-foreground mb-8 font-light">Be the first to know when Ballers Club launches. Drop us a message below.</p>
        <form ref={formRef} className="space-y-4 bg-card border border-white/5 p-5 sm:p-8 rounded-3xl" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email</label>
            <input type="email" name="bc-email" required className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" placeholder="your@email.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Phone <span className="text-muted-foreground font-light">(optional)</span></label>
            <input type="tel" name="bc-phone" className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors" placeholder="+44 7000 000000" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Message</label>
            <textarea name="bc-message" required rows={3} className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors resize-none" placeholder="Tell us a bit about yourself or who you're enquiring for..." />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="w-full py-4 rounded-full bg-primary text-primary-foreground font-bold uppercase tracking-wide text-sm hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isPending ? "Sending..." : "Register Interest"}
          </button>
        </form>
      </div>
    </div>
  );
}
