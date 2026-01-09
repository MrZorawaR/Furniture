"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  icon,
  disabled = false,
  type = "button",
}: ButtonProps) {
  const baseClass = `btn btn-${variant} ${className}`;
  
  const style = disabled ? { opacity: 0.5, pointerEvents: "none" as const } : {};

  if (href) {
    return (
      <a href={href} className={baseClass} style={style}>
        {children}
        {icon && <span>{icon}</span>}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={baseClass}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {children}
      {icon && <span>{icon}</span>}
    </button>
  );
}

// Arrow icon
export function ArrowIcon({ direction = "right" }: { direction?: "right" | "down" | "left" | "up" }) {
  const rotation = { right: 0, down: 90, left: 180, up: 270 };
  
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      style={{ transform: `rotate(${rotation[direction]}deg)` }}
    >
      <path
        d="M3 8h10M10 5l3 3-3 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Scroll indicator
export function ScrollIndicator({ onClick }: { onClick?: () => void }) {
  return (
    <motion.button
      className="scroll-hint"
      onClick={onClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      aria-label="Scroll down"
    >
      <span className="text-caption" style={{ fontSize: "0.625rem", letterSpacing: "0.2em" }}>
        Scroll
      </span>
      <div className="scroll-hint-line" />
    </motion.button>
  );
}
