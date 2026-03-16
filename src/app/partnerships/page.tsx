import type { Metadata } from "next";
import PartnershipsClient from "./PartnershipsClient";

export const metadata: Metadata = {
  title: "Partnerships | Blueprint Plaza LDN",
  description: "Blueprint Plaza collaborates with London's most exciting emerging artists, creatives, and industry-leading brands.",
  openGraph: {
    title: "Partnerships | Blueprint Plaza LDN",
    description: "Blueprint Plaza collaborates with London's most exciting emerging artists, creatives, and industry-leading brands.",
    siteName: "Blueprint Plaza LDN",
    type: "website",
  },
};

export default function PartnershipsPage() {
  return <PartnershipsClient />;
}
