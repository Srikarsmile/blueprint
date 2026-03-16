import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Blueprint Plaza LDN",
  description: "Terms of Service for Blueprint Plaza LDN. Please read these terms carefully before using our services.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 container mx-auto">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tighter mb-12">
          Terms of Service.
        </h1>

        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using the Blueprint Plaza LDN website and services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              2. Studio Bookings
            </h2>
            <p>All studio bookings are subject to the following conditions:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Bookings must be made in advance through our website or by contacting us directly</li>
              <li>Payment is required at the time of booking unless otherwise agreed</li>
              <li>Cancellations must be made at least 24 hours before the scheduled session for a full refund</li>
              <li>Late arrivals may result in reduced session time without refund</li>
              <li>Blueprint Plaza LDN reserves the right to cancel or reschedule bookings with reasonable notice</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              3. Use of Facilities
            </h2>
            <p>
              When using our studio and facilities, you agree to treat all equipment with care and respect. You are responsible for any damage caused during your session. Blueprint Plaza LDN is not liable for any personal belongings left on the premises.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              4. Intellectual Property
            </h2>
            <p>
              All content created during studio sessions remains the intellectual property of the creator unless otherwise agreed in writing. Blueprint Plaza LDN retains the right to use session footage and images for promotional purposes with your consent.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              5. Community Programmes
            </h2>
            <p>
              Participation in our community programmes (including Ballers Club, Plaza Lab, Plaza Hub, and Plaza Audio) is subject to additional terms which will be communicated at the time of enrolment. We reserve the right to refuse or revoke participation if our community guidelines are not followed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              6. Limitation of Liability
            </h2>
            <p>
              Blueprint Plaza LDN shall not be held liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability shall not exceed the amount paid for the specific service in question.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              7. Changes to Terms
            </h2>
            <p>
              We reserve the right to update these Terms of Service at any time. Changes will be posted on this page with an updated date. Continued use of our services after changes constitutes acceptance of the revised terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              8. Contact Us
            </h2>
            <p>
              If you have any questions about these Terms of Service, please contact us at{" "}
              <a href="mailto:Info@blueprintplaza.com" className="text-primary hover:underline">
                Info@blueprintplaza.com
              </a>.
            </p>
          </section>

          <p className="text-sm text-muted-foreground/60 pt-8 border-t border-border">
            Registered Charity Number: 1214824. These terms were last updated in 2025.
          </p>
        </div>
      </div>
    </div>
  );
}
