"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const imagesRow1 = [
  "/images/wix/13_ee66cf_816eec0bb92b46c482e326922e296563~mv2.jpg",
  "/images/wix/15_ee66cf_1f71f55bd3754e3f9ef09a22ea22c6d5~mv2.jpg",
  "/images/wix/0_ee66cf_25f65d503c884410b688cf6275b56bcef000.jpg",
  "/images/wix/19_ee66cf_df77d463341d404d9d39e9e17d96e7e9~mv2.jpeg",
  "/images/wix/9_ee66cf_818a2c04b0614fa3a79e2d2dd85d659b~mv2.jpeg",
  "/images/wix/4_ee66cf_6dbd33b279504cf8b986a6ed3385391b~mv2.jpeg",
  "/images/wix/6_ee66cf_055a8558187449f3abef5ffecfe010c3~mv2.jpeg",
];

const imagesRow2 = [
  "/images/wix/14_ee66cf_8ccbb60385264a6f83b37b1465ede3cb~mv2.jpg",
  "/images/wix/25_ee66cf_12c6244c66d5414cace386ba1346097b~mv2.jpg",
  "/images/wix/5_97d0fb_ae7596aa4aa441f79b5048e53f287338~mv2.jpg",
  "/images/wix/11_ee66cf_5c236b9219c646cb94ec7d494e70de0b~mv2.jpeg",
  "/images/wix/3_ee66cf_4e9cda0cc7f94e4c81def788bb5488c6~mv2.jpeg",
  "/images/wix/23_ee66cf_a573bfc56a764117bfa10d9432fa2c08~mv2.jpg",
  "/images/wix/16_ee66cf_04c5757ce67d434b93272adee583f34e~mv2.jpg",
];

const imagesRow3 = [
  "/images/wix/24_ee66cf_bfb81a4e9f0d4cfda8b040dccc137a3c~mv2.jpeg",
  "/images/wix/12_ee66cf_323c17aee4da4dcc9774cef178a93031~mv2.jpg",
  "/images/wix/2_ee66cf_58f4eaacb6d04764a54e89714da386cb~mv2.jpeg",
  "/images/wix/20_ee66cf_12d6e19df3c7473aad546d4d9577956f~mv2.jpg",
  "/images/wix/22_ee66cf_4384b157807549868bba48fd159e3a9f~mv2.jpg",
  "/images/wix/7_97d0fb_4e6d15777f4e4ef391f2a390f03b034c~mv2.jpg",
  "/images/wix/10_97d0fb_84c9cf9bd7f348acba1421f89a610319~mv2.jpg",
];

// Pure CSS marquee — no JS per frame, runs entirely on the GPU compositor thread
const MarqueeRow = ({
  images,
  direction = "left",
  speed = 40,
}: {
  images: string[];
  direction?: "left" | "right";
  speed?: number;
}) => (
  <div className="flex overflow-hidden relative w-full h-40 sm:h-48 md:h-64 mb-4 group">
    <div
      className={`${direction === "left" ? "animate-marquee-left" : "animate-marquee-right"} group-hover:[animation-play-state:paused]`}
      style={{
        animationDuration: `${speed}s`,
        display: "flex",
        whiteSpace: "nowrap",
        willChange: "transform",
      }}
    >
      {[...images, ...images].map((src, idx) => (
        <div
          key={idx}
          className="h-full w-72 md:w-96 flex-shrink-0 px-2"
        >
          <div className="w-full h-full relative rounded-2xl overflow-hidden border border-white/8">
            <Image
              src={src}
              alt=""
              aria-hidden={true}
              fill
              sizes="384px"
              className="object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export function Showcase() {
  return (
    <section className="py-24 bg-background overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 text-center mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-xs font-bold uppercase tracking-widest mb-4">
            Inside The Plaza
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-6xl font-bold uppercase tracking-tighter text-glow max-w-2xl mx-auto">
            Our Facilities. <br /> Your Vision.
          </h2>
        </motion.div>
      </div>

      <div className="relative overflow-hidden">
        <MarqueeRow images={imagesRow1} direction="left" speed={45} />
        <MarqueeRow images={imagesRow2} direction="right" speed={50} />
        <MarqueeRow images={imagesRow3} direction="left" speed={60} />
      </div>
    </section>
  );
}
