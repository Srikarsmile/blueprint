import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Blueprint Plaza LDN",
  description: "Privacy Policy for Blueprint Plaza LDN. Learn how we collect, use, and protect your personal information.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 md:px-12 container mx-auto">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tighter mb-12">
          Privacy Policy.
        </h1>

        <div className="space-y-8 text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              1. Information We Collect
            </h2>
            <p>
              When you use our website, book a studio session, or participate in our programmes, we may collect personal information such as your name, email address, phone number, and payment details. We also collect usage data through cookies and analytics tools to improve your experience.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              2. How We Use Your Information
            </h2>
            <p>We use your personal information to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Process studio bookings and payments</li>
              <li>Communicate with you about our services and programmes</li>
              <li>Improve our website and user experience</li>
              <li>Comply with legal obligations</li>
              <li>Send you updates about Blueprint Plaza LDN (with your consent)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              3. Data Protection
            </h2>
            <p>
              We are committed to protecting your personal data in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. We implement appropriate technical and organisational measures to safeguard your information.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              4. Sharing Your Information
            </h2>
            <p>
              We do not sell your personal information to third parties. We may share your data with trusted service providers who assist us in operating our website, processing payments, or delivering our services, subject to appropriate data protection agreements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              5. Your Rights
            </h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to or restrict processing of your data</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-foreground mb-3 font-heading uppercase">
              6. Contact Us
            </h2>
            <p>
              If you have any questions about this Privacy Policy or wish to exercise your data protection rights, please contact us at{" "}
              <a href="mailto:Info@blueprintplaza.com" className="text-primary hover:underline">
                Info@blueprintplaza.com
              </a>.
            </p>
          </section>

          <p className="text-sm text-muted-foreground/60 pt-8 border-t border-border">
            Registered Charity Number: 1214824. This policy was last updated in 2025.
          </p>
        </div>
      </div>
    </div>
  );
}
