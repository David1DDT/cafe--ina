"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, Calendar, Coffee } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 flex items-center justify-center min-h-[90vh] bg-mocha-dark text-white">
      {/* Background Image with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.jpg"
          alt="Cafe Interior"
          fill
          priority
          className="object-cover opacity-35 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-mocha-dark/50" />
      </div>

      {/* Decorative Glow elements */}
      <div className="absolute -top-40 -left-40 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 h-[400px] w-[400px] rounded-full bg-accent/15 blur-[120px] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-accent backdrop-blur-md mb-8 animate-pulse-glow">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Scânteia ta zilnică de conexiune și cafeină</span>
        </div>

        <h1 className="text-5xl font-black tracking-tight sm:text-7xl mb-8 leading-[1.1] text-foreground dark:text-white">
          Experimentează <span className="text-primary">cafe</span>{" "}
          <span className="relative inline-block text-accent">
            *
            <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-2xl animate-ping opacity-75">*</span>
          </span>{" "}
          <span className="text-primary">ina</span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg sm:text-xl text-foreground/80 dark:text-zinc-300 mb-12 leading-relaxed">
          Mai mult decât o simplă ceașcă de cafea. Este asteriscul – pauza intenționată din ziua ta, scânteia creativă din gândurile tale și spațiul cald în care înfloresc conversațiile.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#menu"
            className="w-full sm:w-auto inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:bg-primary-hover hover:scale-105"
          >
            <Coffee className="h-4 w-4" />
            Explorează Meniul
          </a>
          <a
            href="#reserve"
            className="w-full sm:w-auto inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 text-sm font-bold text-white shadow-sm backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/40 hover:scale-105"
          >
            <Calendar className="h-4 w-4 text-accent" />
            Rezervă o Masă
          </a>
        </div>

        {/* Feature Highlights */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { label: "Boabe Premium", value: "Origine Unică" },
            { label: "Latte Semnătură", value: "Asterisk Dust" },
            { label: "Selector Vibe", value: "Laborator Brew" },
            { label: "Program", value: "07:00 - 21:00" }
          ].map((item, idx) => (
            <div
              key={idx}
              className="glass p-4 rounded-2xl flex flex-col justify-center items-center text-center transition-all duration-300 hover:border-primary/40 hover:translate-y-[-4px]"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">{item.label}</span>
              <span className="text-sm font-bold text-foreground dark:text-white">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
