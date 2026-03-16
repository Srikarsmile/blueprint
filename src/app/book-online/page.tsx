import type { Metadata } from "next";
import BookOnlineClient from "./BookOnlineClient";

export const metadata: Metadata = {
  title: "Book Online | Blueprint Plaza LDN",
  description: "Book your studio session at Blueprint Plaza LDN. Choose from Standard, Professional, or Commercial packages.",
  openGraph: {
    title: "Book Online | Blueprint Plaza LDN",
    description: "Book your studio session at Blueprint Plaza LDN. Choose from Standard, Professional, or Commercial packages.",
    siteName: "Blueprint Plaza LDN",
    type: "website",
  },
};

export default function BookOnlinePage() {
  return <BookOnlineClient />;
}
