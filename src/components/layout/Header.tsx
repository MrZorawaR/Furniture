"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Collection", href: "#products" },
  { label: "Materials", href: "#material" },
  { label: "Our Story", href: "#story" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300"
        style={{
          backgroundColor: isScrolled ? "rgba(250, 248, 245, 0.97)" : "transparent",
          backdropFilter: isScrolled ? "blur(8px)" : "none",
          boxShadow: isScrolled ? "0 1px 0 rgba(0,0,0,0.04)" : "none",
        }}
      >
        <div className="container">
          <nav
            className="flex items-center justify-between transition-all duration-300"
            style={{ 
              paddingTop: isScrolled ? "0.875rem" : "1.25rem",
              paddingBottom: isScrolled ? "0.875rem" : "1.25rem",
            }}
          >
            {/* Logo */}
            <a href="#hero" className="relative z-10">
              <span
                className="text-h3"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 500,
                  color: "var(--color-wood-900)",
                }}
              >
                Shyam
                <span style={{ fontWeight: 400, fontStyle: "italic" }}> Furniture</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-caption relative group"
                  style={{ 
                    color: "var(--color-wood-600)",
                    fontSize: "0.7rem",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-wood-900)"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-wood-600)"}
                >
                  {item.label}
                  <span
                    className="absolute -bottom-0.5 left-0 right-0 h-px origin-left scale-x-0 group-hover:scale-x-100"
                    style={{
                      backgroundColor: "var(--color-gold)",
                      transition: "transform 0.25s ease",
                    }}
                  />
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <a
              href="#contact"
              className="hidden lg:inline-flex btn btn-primary"
              style={{ padding: "8px 20px", fontSize: "0.65rem" }}
            >
              Get in Touch
            </a>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden relative z-10 p-2 -mr-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              <div className="flex flex-col gap-1 w-5">
                <span
                  className="block h-0.5 transition-transform duration-200"
                  style={{ 
                    backgroundColor: "var(--color-wood-800)",
                    transform: isMobileMenuOpen ? "rotate(45deg) translateY(4px)" : "none",
                  }}
                />
                <span
                  className="block h-0.5 transition-opacity duration-200"
                  style={{ 
                    backgroundColor: "var(--color-wood-800)",
                    opacity: isMobileMenuOpen ? 0 : 1,
                  }}
                />
                <span
                  className="block h-0.5 transition-transform duration-200"
                  style={{ 
                    backgroundColor: "var(--color-wood-800)",
                    transform: isMobileMenuOpen ? "rotate(-45deg) translateY(-4px)" : "none",
                  }}
                />
              </div>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[99] flex flex-col items-center justify-center gap-6"
            style={{ backgroundColor: "var(--color-cream-100)" }}
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-h1"
                style={{ color: "var(--color-wood-900)" }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            
            <a
              href="#contact"
              className="btn btn-primary mt-6"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get in Touch
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;
