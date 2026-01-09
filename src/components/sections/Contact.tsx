"use client";

import { motion } from "framer-motion";

export function Contact() {
  return (
    <section
      id="contact"
      className="section-lg relative overflow-hidden"
      style={{ backgroundColor: "var(--color-wood-900)" }}
    >
      <div className="container relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Diamond Accent */}
          <motion.div
            className="accent-diamond mx-auto mb-8"
            style={{ backgroundColor: "var(--color-gold)" }}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          />

          {/* Label */}
          <motion.span
            className="text-label block mb-5"
            style={{ color: "var(--color-gold)" }}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Begin Your Project
          </motion.span>

          {/* Headline */}
          <motion.h2
            className="text-display-lg mb-6"
            style={{ color: "var(--color-cream-100)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Let's Build Something
            <span className="block" style={{ fontStyle: "italic" }}>Beautiful Together</span>
          </motion.h2>

          {/* Divider */}
          <motion.div
            className="divider mx-auto mb-8"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />

          {/* Description */}
          <motion.p
            className="text-body-lg mb-10"
            style={{ color: "var(--color-cream-400)" }}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            Whether you're planning a new project or looking for premium materials, 
            we're here to help bring your vision to life.
          </motion.p>

          {/* Email */}
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a
              href="mailto:shyamfurniture1972@gmail.com"
              className="text-h2 inline-block relative group"
              style={{ color: "var(--color-cream-100)" }}
            >
              shyamfurniture1972@gmail.com
              <span
                className="absolute -bottom-1 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100"
                style={{
                  backgroundColor: "var(--color-gold)",
                  transition: "transform 0.3s ease",
                }}
              />
            </a>
          </motion.div>

          {/* CTA */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <a
              href="mailto:shyamfurniture1972@gmail.com"
              className="btn"
              style={{
                backgroundColor: "var(--color-gold)",
                color: "var(--color-wood-900)",
              }}
            >
              Send a Message
            </a>
            <a
              href="tel:+919999999999"
              className="btn btn-ghost"
              style={{ color: "var(--color-cream-400)" }}
            >
              Or Call Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
