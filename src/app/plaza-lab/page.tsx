import type { Metadata } from "next";
import PlazaLabClient from "./PlazaLabClient";

export const metadata: Metadata = {
  title: "Plaza Lab | Blueprint Plaza LDN",
  description: "Plaza Lab offers discounted or free studio time to selected creators in exchange for active participation in collaborative growth.",
  openGraph: {
    title: "Plaza Lab | Blueprint Plaza LDN",
    description: "Plaza Lab offers discounted or free studio time to selected creators in exchange for active participation in collaborative growth.",
    siteName: "Blueprint Plaza LDN",
    type: "website",
  },
};

export default function PlazaLabPage() {
  return <PlazaLabClient />;
}
