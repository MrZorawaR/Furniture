"use client";

import { motion } from "framer-motion";

// Properly curated images for a furniture business
const milestones = [
  {
    year: "1972",
    title: "The Foundation",
    description: "Started with a small workshop and a vision to bring premium quality wood materials to discerning craftsmen. Our founder believed in one thing: never compromise on quality.",
    imageSrc: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80",
  },
  {
    year: "1995",
    title: "Expanding Horizons",
    description: "Introduced international laminates and designer doors, evolving into a comprehensive destination for all interior material needs.",
    imageSrc: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    year: "Today",
    title: "Three Generations",
    description: "Now led by the third generation, serving thousands of architects, designers, and builders with the same commitment—elevated for the modern age.",
    imageSrc: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  },
];

export function Story() {
  return (
    <section
      id="story"
      className="section-lg"
      style={{ backgroundColor: "var(--color-cream-100)" }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            className="flex items-center justify-center gap-4 mb-5"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="divider-short" style={{ opacity: 0.5 }} />
            <span className="text-label">Our Journey</span>
            <div className="divider-short" style={{ opacity: 0.5 }} />
          </motion.div>

          <motion.h2
            className="text-display-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Craftsmanship
            <span className="block" style={{ fontStyle: "italic" }}>Through Generations</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {milestones.map((milestone, index) => {
            const isReversed = index % 2 === 1;
            const isLast = index === milestones.length - 1;
            
            return (
              <motion.div
                key={milestone.year}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${!isLast ? 'mb-20' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5 }}
              >
                {/* Image */}
                <div
                  className={`relative aspect-[4/3] overflow-hidden ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${milestone.imageSrc})` }}
                  />
                  <div className="overlay-gradient" />
                  
                  {/* Year Badge */}
                  <div
                    className="absolute bottom-5 left-5 px-4 py-2"
                    style={{
                      backgroundColor: "var(--color-wood-800)",
                      color: "var(--color-cream-100)",
                    }}
                  >
                    <span className="text-h3" style={{ fontFamily: "var(--font-display)" }}>
                      {milestone.year}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={`${isReversed ? 'lg:order-1 lg:text-right' : 'lg:order-2'}`}>
                  <div className={`max-w-sm ${isReversed ? 'lg:ml-auto' : ''}`}>
                    <div
                      className={`divider-short mb-5 ${isReversed ? 'lg:ml-auto' : ''}`}
                    />
                    <h3 className="text-h2 mb-4">{milestone.title}</h3>
                    <p className="text-body-lg">{milestone.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Story;
