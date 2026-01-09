"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  href?: string;
}

export function Card({ children, className = "", href }: CardProps) {
  const content = (
    <div className={`card ${className}`}>
      {children}
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block" style={{ textDecoration: "none", color: "inherit" }}>
        {content}
      </a>
    );
  }

  return content;
}

// Simple product card
interface ProductCardProps {
  title: string;
  description: string;
  imageSrc: string;
  href?: string;
}

export function ProductCard({ title, description, imageSrc, href }: ProductCardProps) {
  return (
    <Card href={href}>
      <div className="card-image" style={{ height: "280px" }}>
        <div
          className="card-image-bg"
          style={{
            backgroundImage: `url(${imageSrc})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="overlay-gradient" />
      </div>
      <div className="card-content">
        <h3 className="text-h3 mb-2">{title}</h3>
        <p className="text-body-sm mb-4">{description}</p>
        <span className="text-caption flex items-center gap-2" style={{ color: "var(--color-gold-dark)" }}>
          Explore
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M9 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </div>
    </Card>
  );
}

// Feature card
interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <motion.div
      className="p-8 text-center"
      style={{ backgroundColor: "var(--color-cream-50)" }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-4 flex justify-center" style={{ color: "var(--color-gold)" }}>
        {icon}
      </div>
      <h4 className="text-h3 mb-3">{title}</h4>
      <p className="text-body-sm">{description}</p>
    </motion.div>
  );
}
