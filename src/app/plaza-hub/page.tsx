import type { Metadata } from "next";
import PlazaHubClient from "./PlazaHubClient";

export const metadata: Metadata = {
  title: "Plaza Hub | Blueprint Plaza LDN",
  description: "Plaza Hub is the creative heartbeat of Blueprint Plaza — a space where media, arts, and culture collide.",
  openGraph: {
    title: "Plaza Hub | Blueprint Plaza LDN",
    description: "Plaza Hub is the creative heartbeat of Blueprint Plaza — a space where media, arts, and culture collide.",
    siteName: "Blueprint Plaza LDN",
    type: "website",
  },
};

export default function PlazaHubPage() {
  return <PlazaHubClient />;
}
