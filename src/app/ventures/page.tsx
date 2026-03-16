import type { Metadata } from "next";
import VenturesClient from "./VenturesClient";

export const metadata: Metadata = {
  title: "Ventures | Blueprint Plaza LDN",
  description: "Learn about Blueprint Plaza LDN's evolution from Ballers Club into a thriving charitable media production company and creative hub.",
  openGraph: {
    title: "Ventures | Blueprint Plaza LDN",
    description: "Learn about Blueprint Plaza LDN's evolution from Ballers Club into a thriving charitable media production company and creative hub.",
    siteName: "Blueprint Plaza LDN",
    type: "website",
  },
};

export default function VenturesPage() {
  return <VenturesClient />;
}
