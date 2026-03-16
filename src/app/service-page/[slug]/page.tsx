import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageClient, { SERVICE_DATA } from "./ServicePageClient";

export function generateStaticParams() {
  return Object.keys(SERVICE_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_DATA[slug];

  if (!service) {
    return { title: "Service Not Found | Blueprint Plaza LDN" };
  }

  const title = `${service.name} – ${service.duration} | Blueprint Plaza LDN`;
  const description = `${service.name} (${service.duration}) for ${service.price}. ${service.description} Book your studio session at Blueprint Plaza LDN.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: "Blueprint Plaza LDN",
      type: "website",
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_DATA[slug];

  if (!service) {
    notFound();
  }

  return <ServicePageClient slug={slug} />;
}
