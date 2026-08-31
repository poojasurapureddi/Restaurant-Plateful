"use client"
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Utensils, Leaf, Star, ArrowRight, Smile } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-[#f8f7f5] pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Decorative blob background */}
      <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-blue-100/70 blur-2xl -z-0"></div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-2 lg:px-8">
        {/* Left column */}
        <div>
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
            <Smile size={18} />
            Good Food, Good Mood
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl">
            Savor the Taste of
            <br />
            <span className="relative inline-block text-blue-600">
              Freshness!
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 20"
                fill="none"
              >
                <path
                  d="M2 15C50 5 250 5 298 15"
                  stroke="#2563eb"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* Subtext */}
          <p className="mt-6 max-w-md text-lg text-gray-600">
            Discover delicious recipes and local restaurants near you.
          </p>

          {/* CTA */}
          <Link href="/products">
            <button className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 cursor-pointer">
              Explore Menu
              <ArrowRight size={18} />
            </button>
          </Link>

          {/* Feature stats row */}
          <div className="mt-12 flex flex-wrap gap-6 rounded-2xl bg-white p-4 shadow-sm md:gap-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Utensils size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Delicious Dishes</p>
                <p className="text-xs text-gray-500">Curated with love</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
                <Leaf size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Fresh Ingredients</p>
                <p className="text-xs text-gray-500">Locally sourced</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <Star size={18} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">Top Rated</p>
                <p className="text-xs text-gray-500">Loved by foodies</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column - image */}
        <div className="relative flex justify-center">
          <div className="absolute h-[420px] w-[420px] rounded-[45%_55%_60%_40%/50%_45%_55%_50%] bg-blue-100"></div>
          <Image
            src="/hero-food.png"
            alt="Fresh salmon dish with salad"
            width={600}
            height={600}
            className="relative z-10 w-full max-w-md object-contain md:max-w-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;