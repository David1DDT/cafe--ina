"use client";

import React, { useState, useEffect } from "react";
import { ShoppingBag, Coffee, Sparkles, Sun, Moon } from "lucide-react";

interface NavbarProps {
  cartItemCount: number;
  onCartToggle: () => void;
}

export default function Navbar({ cartItemCount, onCartToggle }: NavbarProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme === "dark" || (!savedTheme && systemPrefersDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    }
    setTimeout(() => {
      setTheme(isDark ? "dark" : "light");
    }, 0);
  }, []);

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full glass transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-md transition-transform duration-300 group-hover:scale-110">
            <Coffee className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 text-accent animate-pulse">
              <Sparkles className="h-4 w-4 fill-current" />
            </span>
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            cafe <span className="text-primary font-black animate-pulse">*</span> ina
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
          <a href="#about" className="hover:text-primary transition-colors">Povestea Noastră</a>
          <a href="#menu" className="hover:text-primary transition-colors">Meniu</a>
          <a href="#customizer" className="hover:text-primary transition-colors flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Laborator Brew
          </a>
          <a href="#vibe" className="hover:text-primary transition-colors">Găsește Vibe-ul</a>
          <a href="#reserve" className="hover:text-primary transition-colors">Rezervă o Masă</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-color hover:bg-mocha-light/20 transition-all duration-300 group cursor-pointer"
            aria-label="Comută modul întunecat/luminos"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5 text-foreground group-hover:text-primary transition-colors" />
            ) : (
              <Sun className="h-5 w-5 text-foreground group-hover:text-primary transition-colors" />
            )}
          </button>

          <a
            href="#reserve"
            className="hidden sm:inline-flex h-9 items-center justify-center rounded-full bg-primary px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover"
          >
            Rezervare
          </a>
          
          <button
            onClick={onCartToggle}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border-color hover:bg-mocha-light/20 transition-all duration-300 group cursor-pointer"
            aria-label="Comută coșul de cumpărături"
          >
            <ShoppingBag className="h-5 w-5 text-foreground group-hover:text-primary transition-colors" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-white shadow animate-bounce">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
