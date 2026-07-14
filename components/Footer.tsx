"use client";

import React, { useState } from "react";
import { Coffee, Send, Clock, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <footer id="contact" className="bg-mocha-dark text-zinc-300 border-t border-border-color/30 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <a href="#" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                <Coffee className="h-4.5 w-4.5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                cafe <span className="text-primary font-black animate-pulse">*</span> ina
              </span>
            </a>
            
            <p className="text-sm text-zinc-400 leading-relaxed">
              Preparăm pauze. Un spațiu delicios și intenționat în mijlocul rutinei tale active. Boabe prăjite artizanal, extracție meticuloasă, atmosferă primitoare.
            </p>
            
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors text-zinc-400" aria-label="Instagram">
                <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="hover:text-primary transition-colors text-zinc-400" aria-label="Facebook">
                <svg className="h-5 w-5 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" /> Ore de Pauză
            </h4>
            <ul className="text-sm space-y-2 text-zinc-400">
              <li className="flex justify-between">
                <span>Luni - Vineri</span>
                <span className="font-semibold text-zinc-300">07:00 - 21:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sâmbătă</span>
                <span className="font-semibold text-zinc-300">08:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Duminică</span>
                <span className="font-semibold text-zinc-300">08:00 - 20:00</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> Locație & Contact
            </h4>
            <ul className="text-sm space-y-3 text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>Bulevardul Creativ nr. 42,<br />Tech District, Centru</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span>+1 (555) 234-8742</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Alătură-te Newsletter-ului</h4>
            <p className="text-xs text-zinc-400">Primește rețete, noutăți despre evenimentele de co-working și coduri secrete de reducere sezoniere.</p>
            
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Adresă de email pentru newsletter
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="adresa.ta@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:border-primary"
                required
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-hover text-white p-2.5 rounded-xl transition-colors shrink-0"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            
            {submitted && (
              <span className="text-[10px] text-green-500 font-bold block animate-fade-in">
                Mulțumim! Verifică-ți e-mailul pentru o reducere de 15%.
              </span>
            )}
          </div>
          
        </div>

        <div className="border-t border-zinc-800 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500">
          <span>&copy; {new Date().getFullYear()} cafe * ina. Toate drepturile rezervate.</span>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-zinc-300">Politica de confidențialitate</a>
            <a href="#" className="hover:text-zinc-300">Termeni și condiții</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
