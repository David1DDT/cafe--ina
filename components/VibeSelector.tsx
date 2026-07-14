"use client";

import React, { useState } from "react";
import { ArrowLeft, RefreshCw, Plus, Check, Heart } from "lucide-react";
import { menuItems, MenuItem } from "./menuData";

interface VibeSelectorProps {
  onAddItem: (item: MenuItem) => void;
}

export default function VibeSelector({ onAddItem }: VibeSelectorProps) {
  const [step, setStep] = useState<number>(1);
  const [energy, setEnergy] = useState<string>("");
  const [flavor, setFlavor] = useState<string>("");
  const [matchResult, setMatchResult] = useState<MenuItem | null>(null);
  const [isAdded, setIsAdded] = useState<boolean>(false);

  const handleNext = (val: string) => {
    if (step === 1) {
      setEnergy(val);
      setStep(2);
    } else if (step === 2) {
      setFlavor(val);
      setStep(3);
    } else if (step === 3) {
      calculateMatch(energy, flavor, val);
      setStep(4);
    }
  };

  const calculateMatch = (eng: string, flv: string, tmp: string) => {
    // Basic recommendation logic matching items in menuItems
    let matchId = "espresso"; // Fallback

    if (eng === "high") {
      if (tmp === "cold") matchId = "nitro-velvet";
      else if (flv === "sweet") matchId = "asterisk-latte";
      else if (flv === "bold") matchId = "espresso";
      else matchId = "shakshuka"; // Savory high energy
    } else if (eng === "steady") {
      if (flv === "earthy") matchId = "matcha-latte";
      else if (flv === "sweet") matchId = "flat-white";
      else if (tmp === "cold") matchId = "cold-brew";
      else matchId = "pourover-v60";
    } else { // chill
      if (flv === "sweet") {
        if (tmp === "dessert") matchId = "pistachio-cruffin";
        else matchId = "vegan-cookie";
      } else if (flv === "earthy") {
        matchId = "spiced-chai";
      } else {
        matchId = "avocado-toast";
      }
    }

    const found = menuItems.find(item => item.id === matchId) || menuItems[0];
    setMatchResult(found);
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
      setIsAdded(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setEnergy("");
    setFlavor("");
    setMatchResult(null);
    setIsAdded(false);
  };

  const handleAdd = () => {
    if (matchResult) {
      onAddItem(matchResult);
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 2000);
    }
  };

  return (
    <section id="vibe" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-accent mb-3 block">Sistem de Recomandări</span>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl mb-6 text-foreground">
            Găsește Vibe-ul
          </h2>
          <p className="text-foreground/75 dark:text-zinc-400">
            Spune-ne cum te simți și vom compara răspunsurile tale cu baza noastră de date de arome pentru a-ți recomanda asocierea perfectă pentru acest moment.
          </p>
        </div>

        {/* Quiz Box */}
        <div className="max-w-xl mx-auto glass p-8 md:p-12 rounded-3xl min-h-[380px] flex flex-col justify-between shadow-xl relative overflow-hidden">
          
          {/* Decorative design */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl pointer-events-none" />

          {/* Progress bar */}
          {step <= 3 && (
            <div className="w-full bg-mocha-light/20 dark:bg-mocha-dark/40 h-1.5 rounded-full overflow-hidden mb-8">
              <div 
                className="bg-primary h-full transition-all duration-300"
                style={{ width: `${((step - 1) / 3) * 100}%` }}
              />
            </div>
          )}

          {/* Steps rendering */}
          <div className="flex-1 flex flex-col justify-center">
            {step === 1 && (
              <div className="space-y-6">
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest">Întrebarea 1 din 3</span>
                <h3 className="text-xl font-bold text-foreground">Care este nivelul tău actual de energie?</h3>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => handleNext("high")}
                    className="w-full text-left px-5 py-4 rounded-xl border border-border-color bg-card-bg text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-all text-foreground"
                  >
                    🚀 Am nevoie de o încărcare masivă (Cofeină multă / plus de energie)
                  </button>
                  <button
                    onClick={() => handleNext("steady")}
                    className="w-full text-left px-5 py-4 rounded-xl border border-border-color bg-card-bg text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-all text-foreground"
                  >
                    🎯 Concentrat și constant (Flux de energie curat, de durată)
                  </button>
                  <button
                    onClick={() => handleNext("chill")}
                    className="w-full text-left px-5 py-4 rounded-xl border border-border-color bg-card-bg text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-all text-foreground"
                  >
                    🧘 Relaxare totală (Atmosferă liniștită, cofeină puțină sau decaf)
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest">Întrebarea 2 din 3</span>
                <h3 className="text-xl font-bold text-foreground">Ce arome poftești?</h3>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => handleNext("bold")}
                    className="w-full text-left px-5 py-4 rounded-xl border border-border-color bg-card-bg text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-all text-foreground"
                  >
                    🪵 Intens și prăjit (Note profunde și bogate de cafea, aromat)
                  </button>
                  <button
                    onClick={() => handleNext("sweet")}
                    className="w-full text-left px-5 py-4 rounded-xl border border-border-color bg-card-bg text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-all text-foreground"
                  >
                    🍯 Dulce și cremos (Vanilie, caramel, patiserie fină)
                  </button>
                  <button
                    onClick={() => handleNext("earthy")}
                    className="w-full text-left px-5 py-4 rounded-xl border border-border-color bg-card-bg text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-all text-foreground"
                  >
                    🌱 Proaspăt și pământiu (Ceai verde, ierburi florale, semințe)
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest">Întrebarea 3 din 3</span>
                <h3 className="text-xl font-bold text-foreground">Ce fel de preparat preferi?</h3>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => handleNext("hot")}
                    className="w-full text-left px-5 py-4 rounded-xl border border-border-color bg-card-bg text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-all text-foreground"
                  >
                    ☕ Fierbinte și confortabil (Cana caldă, latte art perfect)
                  </button>
                  <button
                    onClick={() => handleNext("cold")}
                    className="w-full text-left px-5 py-4 rounded-xl border border-border-color bg-card-bg text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-all text-foreground"
                  >
                    🧊 Rece ca gheața și răcoritor (Cu gheață, nitro, rece)
                  </button>
                  <button
                    onClick={() => handleNext("dessert")}
                    className="w-full text-left px-5 py-4 rounded-xl border border-border-color bg-card-bg text-sm font-semibold hover:border-primary hover:bg-primary/5 transition-all text-foreground"
                  >
                    🥐 O gustare delicioasă (Patiserie sau gustare de brunch)
                  </button>
                </div>
              </div>
            )}

            {step === 4 && matchResult && (
              <div className="space-y-6 text-center py-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent/20 text-accent mb-2 animate-bounce">
                  <Heart className="h-6 w-6 fill-current" />
                </div>
                
                <div>
                  <span className="text-[10px] font-bold text-accent uppercase tracking-widest block mb-1">Potrivirea Ta Perfectă</span>
                  <h3 className="text-2xl font-black text-foreground">{matchResult.name}</h3>
                  <span className="text-sm font-bold text-primary mt-1 block">${matchResult.price.toFixed(2)}</span>
                </div>

                <p className="text-sm text-foreground/80 dark:text-zinc-300 leading-relaxed max-w-sm mx-auto">
                  {matchResult.description}
                </p>

                <div className="flex gap-3 justify-center pt-4">
                  <button
                    onClick={handleReset}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-border-color px-6 text-xs font-bold text-foreground hover:bg-mocha-light/20 transition-colors"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Ia-o de la capăt
                  </button>
                  
                  <button
                    onClick={handleAdd}
                    className={`inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-6 text-xs font-bold text-white shadow-md transition-all duration-300 ${
                      isAdded ? "bg-green-600" : "bg-primary hover:bg-primary-hover"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4" /> Adăugat în cană!
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" /> Adaugă în cană
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Navigation footer of quiz */}
          {step > 1 && step <= 3 && (
            <div className="flex justify-between items-center mt-8 pt-4 border-t border-border-color/50">
              <button
                onClick={handleBack}
                className="flex items-center gap-1 text-xs font-bold text-foreground/60 hover:text-primary transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Înapoi
              </button>
              <span className="text-xs text-foreground/50 font-medium">Întrebarea {step} din 3</span>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
