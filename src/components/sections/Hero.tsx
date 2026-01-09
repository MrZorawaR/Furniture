"use client";

import { motion } from "framer-motion";

const ease = "easeOut";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative md:h-[88vh] flex items-center overflow-hidden pb-16 pt-24"
      style={{ backgroundColor: "var(--color-cream-100)" }}
    >
      {/* Subtle background light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 40% at 70% 35%, rgba(212, 184, 150, 0.16) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 15% 75%, rgba(166, 123, 91, 0.07) 0%, transparent 55%)
          `,
        }}
      />

      {/* Right panel */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.1, delay: 0.4, ease }}
        className="absolute top-1/2 right-0 -translate-y-1/2 hidden lg:block pointer-events-none"
        style={{
          width: "34vw",
          maxWidth: "460px",
          height: "56vh",
        }}
      >
        <div
          className="w-full h-full rounded-l-[2.5rem]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.42,
            boxShadow: "-60px 0 120px rgba(166, 123, 91, 0.18)",
          }}
        />
      </motion.div>

      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-xl">
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="accent-diamond" />
            <span className="text-label tracking-wider uppercase opacity-80">
              Est. 1972
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="text-display-xl leading-[0.95] mb-3"
          >
            <span className="block">Shyam</span>
            <span className="block italic font-normal opacity-90">
              Furniture
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease }}
            className="text-h3 mb-6"
            style={{
              color: "var(--color-wood-500)",
              fontFamily: "var(--font-display)",
              fontWeight: 400,
            }}
          >
            & Traders
          </motion.p>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45, ease }}
            style={{ transformOrigin: "left" }}
            className="divider mb-6"
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55, ease }}
            className="text-body-lg max-w-md mb-8 leading-relaxed"
          >
            Premium plywood, designer doors, elegant laminates, and professional
            hardware—crafted for timeless interiors.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease }}
            className="flex items-center gap-6 flex-wrap"
          >
            <a href="#products" className="btn btn-primary">
              Explore Collection
            </a>

            <a
              href="#story"
              className="btn btn-ghost group flex items-center gap-2"
            >
              Our Story
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom hairline */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-cream-400), transparent)",
        }}
      />
    </section>
  );
}

export default Hero;
