"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

// Simplified typography - no animations, just semantic components
// Animations are handled at the section level for better performance

interface TextProps {
  children: ReactNode;
  className?: string;
}

export function DisplayXL({ children, className = "" }: TextProps) {
  return <h1 className={`text-display-xl ${className}`}>{children}</h1>;
}

export function DisplayLG({ children, className = "" }: TextProps) {
  return <h1 className={`text-display-lg ${className}`}>{children}</h1>;
}

export function Heading1({ children, className = "" }: TextProps) {
  return <h2 className={`text-h1 ${className}`}>{children}</h2>;
}

export function Heading2({ children, className = "" }: TextProps) {
  return <h3 className={`text-h2 ${className}`}>{children}</h3>;
}

export function Heading3({ children, className = "" }: TextProps) {
  return <h4 className={`text-h3 ${className}`}>{children}</h4>;
}

export function BodyLarge({ children, className = "" }: TextProps) {
  return <p className={`text-body-lg ${className}`}>{children}</p>;
}

export function Body({ children, className = "" }: TextProps) {
  return <p className={`text-body ${className}`}>{children}</p>;
}

export function Caption({ children, className = "" }: TextProps) {
  return <span className={`text-caption ${className}`}>{children}</span>;
}

export function Label({ children, className = "" }: TextProps) {
  return <span className={`text-label ${className}`}>{children}</span>;
}

// Simple divider
export function Divider({ className = "", center = false }: { className?: string; center?: boolean }) {
  return (
    <div 
      className={`divider ${center ? "mx-auto" : ""} ${className}`}
    />
  );
}
