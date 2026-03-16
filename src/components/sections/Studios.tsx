"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const STUDIOS = [
  {
    name: "The Blueprint",
    slug: "standard",
    subtitle: "West Norwood's Premier Luxury Media Studio",
    description: `Welcome to The Blueprint, our state-of-the-art media production and podcast suite based in the heart of West Norwood, London. Designed with a striking blue theme that sets the perfect ambience, The Blueprint is more than just a studio – it's an immersive creative experience built to empower the community.

Fully equipped with three high-quality DSLR cameras and professional lighting, The Blueprint ensures your visuals are flawless from every angle. Featuring an ATEM Blackmagic switcher for seamless multi-camera production, an impressive 80-inch TV screen for live playback or presentations, and a sleek cocktail bar to elevate your sessions, every element has been curated for creativity and excellence.

More than a luxury space, The Blueprint exists to support people within our community by providing access to industry-standard facilities for podcasts, video content, DJ sets, and creative projects. Whether you're an emerging artist, content creator, entrepreneur, or local organisation, The Blueprint offers a versatile, professional environment to bring your vision to life.`,
    image: "/images/wix/3_ee66cf_4e9cda0cc7f94e4c81def788bb5488c6~mv2.jpeg",
    comingSoon: false,
  },
  {
    name: "The Batcave",
    slug: "professional",
    subtitle: "Empowering Music Creators in the Community",
    description: `Introducing The Batcave Studio, our premier music production space designed to support and empower people within the community to create high-quality music and content. Inspired by Gotham's iconic aesthetic, The Batcave combines luxury design with an intimate creative atmosphere to bring your projects to life.

This unique studio features top-tier recording equipment and will be staffed by qualified, experienced engineers dedicated to helping you achieve the best possible sound. Whether you're an upcoming artist, producer, or content creator, The Batcave offers the tools and environment needed to realise your vision at a professional standard.

Currently under construction, The Batcave will soon open its doors as a transformative space for the local creative scene. If you would like to support the development of this project and invest in empowering talent within the community, please get in touch.`,
    image: "/images/wix/16_ee66cf_04c5757ce67d434b93272adee583f34e~mv2.jpg",
    comingSoon: false,
  },
  {
    name: "Metropolis",
    slug: "commercial",
    subtitle: "Coming Soon",
    description: "Broadcast & Podcast studio",
    image: "/images/wix/17_97d0fb_af25ffcc241c432aa2499d63c24334f9~mv2.png",
    comingSoon: true,
  },
];

type Studio = (typeof STUDIOS)[number];

function StudioRow({ studio, index }: { studio: Studio; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
    >
      {/* Image */}
      <div
        className={`relative rounded-3xl overflow-hidden aspect-[4/3] group ${
          index % 2 === 1 ? "md:order-2" : ""
        }`}
      >
        <Image
          src={studio.image}
          alt={`${studio.name} Studio`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
        {studio.comingSoon && (
          <div className="absolute top-4 right-4 py-1.5 px-4 rounded-full bg-primary/90 text-primary-foreground text-xs font-bold uppercase tracking-widest backdrop-blur-md">
            Coming Soon
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`space-y-4 ${index % 2 === 1 ? "md:order-1" : ""}`}>
        <div className="flex items-center gap-4">
          <span className="font-heading text-5xl font-bold text-foreground/10 leading-none select-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>
        <h3 className="font-heading text-3xl md:text-4xl font-bold uppercase tracking-tight">
          {studio.name}
        </h3>
        <p className="text-primary font-medium text-lg">{studio.subtitle}</p>
        <div className="text-muted-foreground leading-relaxed font-light space-y-4">
          {studio.description.split("\n\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        {!studio.comingSoon ? (
          <Link
            href={`/service-page/${studio.slug}`}
            className="inline-flex items-center gap-2 mt-2 px-6 py-3 rounded-full border border-primary/40 text-primary text-sm font-bold uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-all duration-300 group"
          >
            Book {studio.name}
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <span className="inline-flex items-center gap-2 mt-2 px-6 py-3 rounded-full border border-border text-muted-foreground text-sm font-bold uppercase tracking-wider cursor-default">
            Coming Soon
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function Studios() {
  return (
    <section className="py-24 md:py-32 bg-background" id="studios-showcase">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold uppercase tracking-tighter">
            Our <br />
            <span className="text-primary">Studios.</span>
          </h2>
        </motion.div>

        <div className="space-y-24">
          {STUDIOS.map((studio, index) => (
            <StudioRow key={studio.name} studio={studio} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
