"use client";

const footerLinks = [
  { label: "Doors", href: "#doors" },
  { label: "Plywood", href: "#plywood" },
  { label: "Laminates", href: "#laminates" },
  { label: "Hardware", href: "#hardware" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "var(--color-charcoal)" }}>
      <div className="container">
        {/* Main Content */}
        <div
          className="py-14 grid grid-cols-1 md:grid-cols-3 gap-10 items-start"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
        >
          {/* Brand */}
          <div>
            <span
              className="text-h2 block mb-3"
              style={{ 
                fontFamily: "var(--font-display)",
                color: "var(--color-cream-100)",
              }}
            >
              Shyam Furniture
            </span>
            <p
              className="text-body-sm mb-5"
              style={{ color: "var(--color-cream-500)" }}
            >
              Premium materials for discerning craftsmen since 1972.
            </p>
            <div className="divider-short" style={{ backgroundColor: "var(--color-gold-dark)" }} />
          </div>

          {/* Links */}
          <div>
            <span className="text-label block mb-5" style={{ color: "var(--color-cream-500)" }}>
              Collection
            </span>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-body-sm"
                  style={{ 
                    color: "var(--color-cream-400)",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-cream-100)"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-cream-400)"}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <span className="text-label block mb-5" style={{ color: "var(--color-cream-500)" }}>
              Get in Touch
            </span>
            <a
              href="mailto:shyamfurniture1972@gmail.com"
              className="text-body block mb-2"
              style={{ 
                color: "var(--color-cream-300)",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = "var(--color-gold)"}
              onMouseLeave={(e) => e.currentTarget.style.color = "var(--color-cream-300)"}
            >
              shyamfurniture1972@gmail.com
            </a>
            <span className="text-body-sm" style={{ color: "var(--color-cream-500)" }}>
              Response within 24 hours
            </span>
          </div>
        </div>

        {/* Copyright */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-body-sm" style={{ color: "rgba(255,255,255,0.35)" }}>
            © {currentYear} Shyam Furniture & Traders. All rights reserved.
          </p>
          <a href="https://www.croft.co.in" target="_blank" rel="noopener noreferrer" className="text-body-sm" style={{ color: "var(--color-gold)" }}>
            Powered By Croft
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
