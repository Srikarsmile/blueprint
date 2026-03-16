import type { Metadata } from "next";
import BallersClubClient from "./BallersClubClient";

export const metadata: Metadata = {
  title: "Ballers Club | Blueprint Plaza LDN",
  description: "Ballers Club is Blueprint Plaza LDN's youth engagement initiative using sport and creativity to build futures.",
  openGraph: {
    title: "Ballers Club | Blueprint Plaza LDN",
    description: "Ballers Club is Blueprint Plaza LDN's youth engagement initiative using sport and creativity to build futures.",
    siteName: "Blueprint Plaza LDN",
    type: "website",
  },
};

export default function BallersClubPage() {
  return <BallersClubClient />;
}
