import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Safeguarding & Policies | Blueprint Plaza LDN",
  description: "Blueprint Plaza LDN is committed to providing a safe, secure, and supportive environment for all young people and vulnerable adults.",
  openGraph: {
    title: "Safeguarding & Policies | Blueprint Plaza LDN",
    description: "Blueprint Plaza LDN is committed to providing a safe, secure, and supportive environment for all young people and vulnerable adults.",
    siteName: "Blueprint Plaza LDN",
    type: "website",
  },
};

export default function SafeguardingPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 container mx-auto">
      <div className="max-w-3xl mx-auto">
        <span className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest mb-6">
          Policies
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tighter mb-12">
          Safeguarding.
        </h1>

        <div className="space-y-12 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 font-heading uppercase">Our Commitment</h2>
            <p className="mb-4">
              Blueprint Plaza LDN is committed to providing a safe, secure, and supportive environment for all young people and vulnerable adults engaging in our programmes and using our facilities.
            </p>
            <p>
              We enforce strict background checks (DBS), mandatory safeguarding training for all staff and volunteers, clear codes of conduct, and comprehensive risk assessments for all activities.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4 font-heading uppercase">Key Contacts</h2>
            <ul className="space-y-4 bg-white/5 p-4 sm:p-6 md:p-8 rounded-2xl border border-white/5">
              <li className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0 border-b border-white/10 pb-4">
                <span className="text-foreground font-semibold">Designated Safeguarding Lead (DSL)</span>
                <span>Project Coordinator</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0 border-b border-white/10 pb-4">
                <span className="text-foreground font-semibold">Deputy DSL</span>
                <span>Youth Worker</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0 border-b border-white/10 pb-4">
                <span className="text-foreground font-semibold">Safeguarding Trustee Lead</span>
                <span>Member of the Board of Trustees</span>
              </li>
              <li className="flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-0">
                <span className="text-foreground font-semibold">Volunteer Safeguarding Contact</span>
                <span>Volunteer Coordinator</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
