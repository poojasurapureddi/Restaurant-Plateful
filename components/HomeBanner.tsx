"use client"
import React, { useState, useEffect } from "react";
import Link from "next/link";

const Navigation = () => {
  const [progress, setProgress] = useState(0); // 0 = top, 1 = fully scrolled

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = 200; // distance over which the animation completes
      const value = Math.min(scrollY / maxScroll, 1);
      setProgress(value);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Interpolate values based on scroll progress
  const outerPadding = progress * 16; // 0 -> 16px
  const maxWidth = 100 - progress * 15; // 100% -> 85%
  const borderRadius = progress * 999; // 0 -> fully rounded
  const bgOpacity = 0.7 + progress * 0.0; // stays translucent once scrolling starts, but we toggle via class below

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex justify-center"
      style={{
        paddingTop: `${outerPadding}px`,
        paddingLeft: `${outerPadding}px`,
        paddingRight: `${outerPadding}px`,
        transition: "padding 0.1s linear",
      }}
    >
      <nav
        className={`w-full ${progress > 0.05 ? "bg-white/70 backdrop-blur-lg shadow-lg border border-white/40" : "bg-white shadow-sm"}`}
        style={{
          maxWidth: `${maxWidth}%`,
          borderRadius: `${borderRadius}px`,
          transition: "max-width 0.1s linear, border-radius 0.1s linear, background-color 0.2s linear",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
          <Link href="/" className="text-xl font-bold text-gray-900">
            Plateful
          </Link>

          <div className="hidden md:flex items-center gap-10">
            <Link href="#home" className="text-gray-700 hover:text-blue-600 transition">
              Home
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-blue-600 transition">
              Menu
            </Link>
            <Link href="#about" className="text-gray-700 hover:text-blue-600 transition">
              About
            </Link>
            <Link href="#contact" className="text-gray-700 hover:text-blue-600 transition">
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navigation;