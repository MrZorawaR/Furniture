"use client";

import { motion } from "framer-motion";

// Curated product images - high quality, relevant to furniture/wood industry
const products = [
  {
    id: "doors",
    title: "Designer Doors",
    subtitle: "Flush & Panel",
    description: "Precision-crafted doors that make a statement. From minimalist flush designs to ornate panel work.",
    imageSrc: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    accent: "50+ Designs",
  },
  {
    id: "plywood",
    title: "Premium Plywood",
    subtitle: "Marine & BWR",
    description: "Forest-to-finish quality. Our plywood is selected for grain, strength, and lasting durability.",
    imageSrc: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    accent: "Grade A+",
  },
  {
    id: "laminates",
    title: "Elegant Laminates",
    subtitle: "Decorative & HPL",
    description: "Transform surfaces with our curated collection of textures, patterns, and finishes.",
    imageSrc: "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800&q=80",
    accent: "1000+ Shades",
  },
  {
    id: "hardware",
    title: "Pro Hardware",
    subtitle: "Fittings & Fixtures",
    description: "The invisible details that matter. Professional-grade hardware for flawless installation.",
    imageSrc: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=800&q=80",
    accent: "Premium Brands",
  },
];

export function Products() {
  return (
    <section
      id="products"
      className="section-lg"
      style={{ backgroundColor: "var(--color-cream-50)" }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            className="flex items-center justify-center gap-4 mb-5"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="divider-short" style={{ opacity: 0.5 }} />
            <span className="text-label">Our Collection</span>
            <div className="divider-short" style={{ opacity: 0.5 }} />
          </motion.div>

          <motion.h2
            className="text-display-lg mb-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Materials of
            <span className="block" style={{ fontStyle: "italic" }}> Distinction</span>
          </motion.h2>

          <motion.p
            className="text-body-lg max-w-lg mx-auto"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            Each material is selected for exceptional quality, natural beauty, and enduring strength.
          </motion.p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.a
              key={product.id}
              href={`#${product.id}`}
              className="card block group"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              {/* Image */}
              <div className="card-image relative">
                <div
                  className="card-image-bg absolute inset-0"
                  style={{
                    backgroundImage: `url(${product.imageSrc})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
                <div className="overlay-gradient" />
                
                {/* Badge */}
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 text-caption"
                  style={{
                    backgroundColor: "var(--color-cream-50)",
                    color: "var(--color-wood-700)",
                    fontSize: "0.6rem",
                  }}
                >
                  {product.accent}
                </div>
              </div>

              {/* Content */}
              <div className="card-content">
                <h3 className="text-h3 mb-1">{product.title}</h3>
                <span className="text-body-sm block mb-3" style={{ color: "var(--color-gold-dark)" }}>
                  {product.subtitle}
                </span>
                <p className="text-body-sm mb-4">{product.description}</p>
                
                <span
                  className="text-caption flex items-center gap-2"
                  style={{ color: "var(--color-wood-700)" }}
                >
                  Explore
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
