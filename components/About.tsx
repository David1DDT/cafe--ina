"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, Shield, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-mocha-light/20 dark:bg-mocha-dark/10 overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <div className="relative group">
            {/* Background decorative box */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-accent/20 to-primary/20 opacity-30 blur-lg transition-all duration-500 group-hover:opacity-50" />
            
            <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[4/3]">
              <Image
                src="/pourover.jpg"
                alt="Crafting pour-over coffee"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            {/* Float badge */}
            <div className="absolute -bottom-6 -right-6 glass p-5 rounded-2xl shadow-lg max-w-[200px] animate-float">
              <div className="flex items-center gap-2 mb-1.5 text-primary">
                <Sparkles className="h-4 w-4 fill-current" />
                <span className="text-xs font-bold uppercase tracking-wider">Conceptul Asterisc</span>
              </div>
              <p className="text-xs text-foreground/80 dark:text-zinc-300 leading-relaxed">
                O pauză intenționată în ziua ta. Reconectează-te, reîmprospătează-te și reimaginează-te.
              </p>
            </div>
          </div>

          {/* Text Side */}
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-accent mb-3">Povestea și Conceptul Nostru</span>
            
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl mb-6 text-foreground">
              Ce înseamnă asteriscul <span className="text-primary font-black animate-pulse">*</span> ?
            </h2>
            
            <div className="space-y-6 text-foreground/80 dark:text-zinc-300 leading-relaxed text-base">
              <p>
                În design și sintaxă, un asterisc <span className="text-primary font-bold">*</span> este un simbol folosit pentru a atrage atenția asupra unui lucru, pentru a face trimitere la o notă de subsol sau pentru a reprezenta un element joker (wildcard).
              </p>
              <p>
                La <span className="font-semibold text-foreground">cafe * ina</span>, asteriscul ne reprezintă filozofia. Este acel element neașteptat (wildcard) din rutina ta zilnică. Este pauza pe care o introduci într-o linie de cod, într-un program încărcat de ședințe sau într-o sesiune lungă de învățat. Este locul unde te oprești să respiri, sorbi un espresso extras perfect și începi o conversație.
              </p>
              <p>
                Ne procurăm boabele de cafea exclusiv din cooperative etice de comerț direct din Columbia, Etiopia și Sumatra. Fiecare lot este prăjit în cantități mici (micro-lots) pentru a evidenția profilul unic de aromă al originii, apoi extras cu precizie de bariști care țin la chimia extracției la fel de mult ca și la arta ospitalității.
              </p>
            </div>

            {/* Core Values */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Aprovizionare Etică</h4>
                  <p className="text-sm text-foreground/75 dark:text-zinc-400">Comerț direct și prețuri corecte pentru fermierii noștri globali.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Heart className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">Comunitatea pe Primul Loc</h4>
                  <p className="text-sm text-foreground/75 dark:text-zinc-400">Un spațiu primitor pentru creativi, programatori și visători.</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
