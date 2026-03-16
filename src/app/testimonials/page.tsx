import type { Metadata } from "next";
import TestimonialsClient from "./TestimonialsClient";

export const metadata: Metadata = {
  title: "Testimonials | Blueprint Plaza LDN",
  description: "Hear from the creators, artists, and community members who have used Blueprint Plaza LDN's studios and programmes.",
  openGraph: {
    title: "Testimonials | Blueprint Plaza LDN",
    description: "Hear from the creators, artists, and community members who have used Blueprint Plaza LDN's studios and programmes.",
    siteName: "Blueprint Plaza LDN",
    type: "website",
  },
};

export default function TestimonialsPage() {
  return <TestimonialsClient />;
}
