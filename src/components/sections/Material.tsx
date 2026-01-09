"use client";

import { motion } from "framer-motion";

export function Material() {
  const stats = [
    { value: "52", suffix: "+", label: "Years of Excellence" },
    { value: "15", suffix: "K+", label: "Happy Customers" },
    { value: "100", suffix: "%", label: "Quality Assured" },
  ];

  return (
    <section
      id="material"
      className="relative min-h-[80vh] flex items-center overflow-hidden"
      style={{ backgroundColor: "var(--color-charcoal)" }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80')",
          opacity: 0.25,
        }}
      />

      {/* Content */}
      <div className="container relative z-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div>
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
            >
              <div className="accent-diamond" style={{ backgroundColor: "var(--color-gold)" }} />
              <span className="text-label" style={{ color: "var(--color-gold)" }}>
                Material Excellence
              </span>
            </motion.div>

            <motion.h2
              className="text-display-lg mb-5"
              style={{ color: "var(--color-cream-100)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              The Finest
              <span className="block" style={{ fontStyle: "italic" }}>Marine Plywood</span>
            </motion.h2>

            <motion.div
              className="divider-short mb-6"
              style={{ backgroundColor: "var(--color-gold)" }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              
            />

            <motion.blockquote
              className="text-body-lg mb-8"
              style={{ 
                color: "var(--color-cream-300)",
                fontStyle: "italic",
                borderLeft: "2px solid var(--color-gold-dark)",
                paddingLeft: "1.25rem",
              }}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              "Selected for grain, strength, and character—each sheet tells a story 
              of craftsmanship passed down through three generations."
            </motion.blockquote>

            <motion.a
              href="#contact"
              className="btn btn-outline inline-flex"
              style={{ 
                borderColor: "var(--color-cream-400)",
                color: "var(--color-cream-100)",
              }}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              Get a Quote
            </motion.a>
          </div>

          {/* Right: Stats */}
          <motion.div
            className="grid grid-cols-1 gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="flex items-baseline gap-4 pb-5"
                style={{ 
                  borderBottom: index < stats.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none",
                }}
              >
                <span
                  className="text-display-lg"
                  style={{ 
                    color: "var(--color-gold)",
                    fontWeight: 500,
                    lineHeight: 1,
                  }}
                >
                  {stat.value}
                  <span style={{ fontSize: "0.5em" }}>{stat.suffix}</span>
                </span>
                <span 
                  className="text-body"
                  style={{ color: "var(--color-cream-400)" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Material;
