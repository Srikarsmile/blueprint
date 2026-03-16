import type { Metadata } from "next";
import PlazaAudioClient from "./PlazaAudioClient";

export const metadata: Metadata = {
  title: "Plaza Audio | Blueprint Plaza LDN",
  description: "Plaza Audio is Blueprint Plaza's dedicated space where music, creativity, and community come together in South London.",
  openGraph: {
    title: "Plaza Audio | Blueprint Plaza LDN",
    description: "Plaza Audio is Blueprint Plaza's dedicated space where music, creativity, and community come together in South London.",
    siteName: "Blueprint Plaza LDN",
    type: "website",
  },
};

export default function PlazaAudioPage() {
  return <PlazaAudioClient />;
}
