"use client"
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../app/CartContext";

const Navigation = () => {
  const [progress, setProgress] = useState(0);
  const { getItemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = 200;
      const value = Math.min(scrollY / maxScroll, 1);
      setProgress(value);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const outerPadding = progress * 16;
  const maxWidth = 100 - progress * 15;
  const borderRadius = progress * 999;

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

            <Link href="/Cart" className="relative text-gray-700 hover:text-blue-600 transition">
              <ShoppingCart size={22} />
              {getItemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getItemCount()}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navigation;