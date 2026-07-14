"use client";

import React, { useState } from "react";
import { Coffee, RotateCcw, Sparkles, Plus, Check } from "lucide-react";

interface BrewCustomizerProps {
  onAddCustomItem: (name: string, price: number, description: string) => void;
}

type LiquidType = "espresso" | "milk" | "water" | "cocoa";

export default function BrewCustomizer({ onAddCustomItem }: BrewCustomizerProps) {
  const [layers, setLayers] = useState<{ type: LiquidType; amount: number }[]>([
    { type: "espresso", amount: 30 }
  ]);
  const [syrup, setSyrup] = useState<string>("none");
  const [topping, setTopping] = useState<string>("none");
  const [cupSize, setCupSize] = useState<"small" | "medium" | "large">("medium");
  const [customName, setCustomName] = useState<string>("");
  const [isBrewing, setIsBrewing] = useState<boolean>(false);
  const [isBrewed, setIsBrewed] = useState<boolean>(false);
  const [showSuccess, setShowSuccess] = useState<boolean>(false);

  // Maximum total liquid units in cup
  const maxCapacity = cupSize === "small" ? 100 : cupSize === "medium" ? 150 : 200;

  const totalLiquid = layers.reduce((sum, layer) => sum + layer.amount, 0);

  const getLiquidColor = (type: LiquidType) => {
    switch (type) {
      case "espresso": return "bg-[#3e251c]"; // Dark Espresso Brown
      case "milk": return "bg-[#faf0e6]";     // Milky Cream
      case "water": return "bg-[#e0f2fe]/40"; // Light Blue Transparent
      case "cocoa": return "bg-[#543b32]";    // Chocolate Cocoa Brown
    }
  };
  const getLastLayerColor = () => {
    if (layers.length === 0) return "bg-[#3e251c]";
    return getLiquidColor(layers[layers.length - 1].type);
  };
  const getLiquidName = (type: LiquidType) => {
    switch (type) {
      case "espresso": return "Espresso";
      case "milk": return "Lapte cald";
      case "water": return "Apă fierbinte";
      case "cocoa": return "Cacao lichidă";
    }
  };

  const handleAddLiquid = (type: LiquidType) => {
    if (totalLiquid >= maxCapacity) return;
    
    // Add 25 units or remainder to maxCapacity
    const amountToAdd = Math.min(25, maxCapacity - totalLiquid);
    
    setLayers(prev => {
      // Find if we already have this layer adjacent to edit or just append new layer
      // For visual styling, we pile them up. Let's append as a separate layer
      return [...prev, { type, amount: amountToAdd }];
    });
    setIsBrewed(false);
  };

  const handleRemoveLayer = (index: number) => {
    setLayers(prev => prev.filter((_, idx) => idx !== index));
    setIsBrewed(false);
  };

  const handleReset = () => {
    setLayers([{ type: "espresso", amount: 30 }]);
    setSyrup("none");
    setTopping("none");
    setCustomName("");
    setIsBrewed(false);
    setIsBrewing(false);
  };

  // Calculate Price
  const basePrice = cupSize === "small" ? 2.00 : cupSize === "medium" ? 2.50 : 3.00;
  const espressoCount = layers.filter(l => l.type === "espresso").reduce((sum, l) => sum + l.amount, 0) / 25;
  const milkCount = layers.filter(l => l.type === "milk").reduce((sum, l) => sum + l.amount, 0) / 25;
  const cocoaCount = layers.filter(l => l.type === "cocoa").reduce((sum, l) => sum + l.amount, 0) / 25;
  
  const calculatedPrice = 
    basePrice + 
    (espressoCount * 1.00) + 
    (milkCount * 0.50) + 
    (cocoaCount * 0.75) + 
    (syrup !== "none" ? 0.50 : 0) + 
    (topping !== "none" ? 0.35 : 0);

  const generateRecipeName = () => {
    const parts: string[] = [];
    const hasEspresso = layers.some(l => l.type === "espresso");
    const hasMilk = layers.some(l => l.type === "milk");
    const hasCocoa = layers.some(l => l.type === "cocoa");
    const hasWater = layers.some(l => l.type === "water");

    if (syrup !== "none") {
      const syrupNamesRo: { [key: string]: string } = {
        vanilla: "Sirop de Vanilie",
        caramel: "Sirop de Caramel Sărat",
        hazelnut: "Sirop de Alune"
      };
      parts.push(syrupNamesRo[syrup] || syrup);
    }
    
    if (hasEspresso && hasMilk && hasCocoa) {
      parts.push("Mocha Macchiato");
    } else if (hasEspresso && hasMilk) {
      parts.push("Café Latte");
    } else if (hasEspresso && hasWater) {
      parts.push("Americano");
    } else if (hasCocoa && hasMilk) {
      parts.push("Cacao Caldă");
    } else if (hasEspresso) {
      parts.push("Espresso Extra");
    } else {
      parts.push("Amestec Lab");
    }

    if (topping !== "none") {
      if (topping === "whipped-cream") parts.push("cu Frișcă");
      else if (topping === "cinnamon") parts.push("cu Scorțișoară");
      else if (topping === "cocoa-dust") parts.push("cu Fulgi de Cacao");
    }
    
    return parts.join(" ");
  };

  const handleBrew = () => {
    if (layers.length === 0) return;
    setIsBrewing(true);
    setIsBrewed(false);
    setTimeout(() => {
      setIsBrewing(false);
      setIsBrewed(true);
      setCustomName(generateRecipeName());
    }, 2500);
  };

  const handleAddToCup = () => {
    const finalName = customName.trim() !== "" ? customName : "Preparatul meu personalizat";
    
    // Create description
    const cupSizeNamesRo: { [key: string]: string } = {
      small: "mică",
      medium: "medie",
      large: "mare"
    };
    const syrupNamesRo2: { [key: string]: string } = {
      vanilla: "sirop de vanilie",
      caramel: "sirop de caramel sărat",
      hazelnut: "sirop de alune"
    };
    const toppingNamesRo2: { [key: string]: string } = {
      "whipped-cream": "frișcă",
      cinnamon: "scorțișoară",
      "cocoa-dust": "fulgi de cacao"
    };
    
    const liquidsDesc = layers.map(l => `${l.amount}ml ${getLiquidName(l.type)}`).join(", ");
    const syrupText = syrup !== "none" ? ` + ${syrupNamesRo2[syrup]}` : "";
    const toppingText = topping !== "none" ? ` + ${toppingNamesRo2[topping]}` : "";
    const finalDesc = `Preparat personalizat (cană ${cupSizeNamesRo[cupSize] || cupSize}): ${liquidsDesc}${syrupText}${toppingText}`;

    onAddCustomItem(finalName, calculatedPrice, finalDesc);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <section id="customizer" className="py-24 bg-mocha-light/10 dark:bg-[#0c0908] border-t border-b border-border-color/30">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-accent mb-3 block">Experiență Interactivă</span>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl mb-6 text-foreground">
            Laboratorul Brew
          </h2>
          <p className="text-foreground/75 dark:text-zinc-400">
            Experimentează cu ingrediente, ajustează proporțiile și personalizează-ți propria băutură. Bariștii noștri o vor prepara exact așa cum dorești.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Left Column: Controls */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              1. Alege Ingredientele
            </h3>

            {/* Cup Size Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Mărime Cană</label>
              <div className="flex gap-2">
                {(["small", "medium", "large"] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => { setCupSize(size); setIsBrewed(false); }}
                    className={`flex-1 py-2 text-xs font-bold uppercase rounded-lg border transition-all duration-300 ${
                      cupSize === size
                        ? "bg-primary text-white border-primary shadow-sm"
                        : "border-border-color bg-card-bg text-foreground/80 hover:bg-mocha-light/30 dark:hover:bg-mocha-dark/50"
                    }`}
                  >
                    {size === "small" ? "Mică" : size === "medium" ? "Medie" : "Mare"} ({size === "small" ? "100ml" : size === "medium" ? "150ml" : "200ml"})
                  </button>
                ))}
              </div>
            </div>

            {/* Pour Liquids */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">
                Toarnă Baza (Capacitate: {totalLiquid}/{maxCapacity}ml)
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(["espresso", "milk", "water", "cocoa"] as LiquidType[]).map((type) => (
                  <button
                    key={type}
                    disabled={totalLiquid >= maxCapacity || isBrewing}
                    onClick={() => handleAddLiquid(type)}
                    className="flex items-center justify-between px-4 py-3 text-xs font-bold rounded-xl border border-border-color bg-card-bg text-foreground/90 hover:bg-primary/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    <span className="flex items-center gap-2">
                      <span className={`h-3 w-3 rounded-full ${
                        type === "espresso" ? "bg-[#3e251c]" :
                        type === "milk" ? "bg-[#faf0e6] border border-border-color" :
                        type === "water" ? "bg-[#e0f2fe]" : "bg-[#543b32]"
                      }`} />
                      {getLiquidName(type)}
                    </span>
                    <span className="text-[10px] text-primary group-hover:translate-x-0.5 transition-transform">+25ml</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="brew-syrup" className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Siropuri de Aromă (+0.50 $)</label>
              <select
                id="brew-syrup"
                value={syrup}
                onChange={(e) => { setSyrup(e.target.value); setIsBrewed(false); }}
                className="w-full px-4 py-2.5 rounded-xl border border-border-color bg-card-bg text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="none">Fără Sirop</option>
                <option value="vanilla">Vanilie de Madagascar</option>
                <option value="caramel">Caramel Sărat</option>
                <option value="hazelnut">Alune Prăjite</option>
              </select>
            </div>

            <div>
              <label htmlFor="brew-topping" className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Topping-uri (+0.35 $)</label>
              <select
                id="brew-topping"
                value={topping}
                onChange={(e) => { setTopping(e.target.value); setIsBrewed(false); }}
                className="w-full px-4 py-2.5 rounded-xl border border-border-color bg-card-bg text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="none">Fără Topping</option>
                <option value="whipped-cream">Frișcă</option>
                <option value="cinnamon">Scorțișoară</option>
                <option value="cocoa-dust">Fulgi de Cacao</option>
              </select>
            </div>
            
            {/* Reset Button */}
            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-foreground/60 hover:text-primary transition-colors mt-2"
            >
              <RotateCcw className="h-4 w-4" /> Resetează Ingredientele
            </button>
          </div>

          {/* Middle Column: Interactive Visual Coffee Cup */}
          <div className="lg:col-span-3 flex flex-col items-center">
            <div className="relative flex flex-col justify-end items-center h-[350px] w-full max-w-[200px] border-b-4 border-foreground/30 px-6 pb-6">
              
              {/* Steam Animation */}
              {isBrewing && (
                <div className="absolute top-10 flex gap-2 justify-center z-10 pointer-events-none w-full">
                  <div className="w-1.5 h-16 bg-white/20 blur-[3px] rounded-full animate-steam-1" />
                  <div className="w-1.5 h-16 bg-white/20 blur-[3px] rounded-full animate-steam-2" />
                  <div className="w-1.5 h-16 bg-white/20 blur-[3px] rounded-full animate-steam-3" />
                </div>
              )}

              {/* Cup container */}
              <div className="relative w-full h-[220px] rounded-b-[40px] border-t-2 border-l-4 border-r-4 border-b-4 border-foreground/30 dark:border-zinc-400 overflow-hidden flex flex-col justify-end bg-card-bg/20 shadow-md">
                
                {/* Pouring stream animation */}
                {isBrewing && (
                  <div 
                    className={`absolute top-0 w-2.5 ${getLastLayerColor()} opacity-95 blur-[0.5px] z-10 animate-stream-down`}
                    style={{
                      bottom: `${(totalLiquid / maxCapacity) * 100}%`,
                      left: "calc(50% - 5px)",
                    }}
                  />
                )}
                
                {/* Liquids */}
                <div className="w-full flex flex-col justify-end overflow-hidden transition-all duration-700" style={{ height: `${(totalLiquid / maxCapacity) * 100}%` }}>
                  {layers.map((layer, index) => {
                    const percentage = (layer.amount / totalLiquid) * 100;
                    return (
                      <div
                        key={index}
                        className={`${getLiquidColor(layer.type)} w-full relative group transition-all duration-300`}
                        style={{ height: `${percentage}%` }}
                      >
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-white/5 opacity-0 hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity" onClick={() => handleRemoveLayer(index)}>
                          <span className="text-[9px] bg-red-600/90 text-white font-bold px-1.5 py-0.5 rounded shadow">Elimină</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Syrup layer representation */}
                {syrup !== "none" && (
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4/5 h-2.5 rounded-full bg-accent/40 blur-[2px]" />
                )}

                {/* Topping layer representation */}
                {topping !== "none" && totalLiquid > 0 && (
                  <div 
                    className={`absolute left-0 w-full h-6 transition-all duration-500`}
                    style={{ bottom: `calc(${(totalLiquid / maxCapacity) * 100}% - 8px)` }}
                  >
                    {topping === "whipped-cream" && (
                      <div className="mx-auto w-3/4 h-5 rounded-full bg-white border border-border-color shadow-sm flex items-center justify-center text-[8px] text-zinc-400 font-bold">Frișcă</div>
                    )}
                    {topping === "cinnamon" && (
                      <div className="w-full h-1.5 bg-[#8b5a2b] opacity-80 blur-[0.5px]" />
                    )}
                    {topping === "cocoa-dust" && (
                      <div className="w-full h-1.5 bg-[#3a2010] opacity-80 blur-[0.5px]" />
                    )}
                  </div>
                )}
              </div>

              {/* Cup Handle */}
              <div className="absolute bottom-16 right-0 w-10 h-24 border-t-4 border-r-4 border-b-4 border-foreground/30 dark:border-zinc-400 rounded-r-3xl -z-10" />

              {/* Base Coaster */}
              <div className="w-[120%] h-3 bg-foreground/10 dark:bg-zinc-700/50 rounded-full mt-4" />
            </div>
            
            {/* Visual Stats */}
            <div className="mt-4 text-center">
              <span className="text-xs font-bold text-foreground/60 uppercase">Compoziție</span>
              <div className="flex gap-2 flex-wrap justify-center mt-1.5">
                {layers.length === 0 ? (
                  <span className="text-xs text-foreground/50 italic">Cană goală</span>
                ) : (
                  Array.from(new Set(layers.map(l => l.type))).map((type) => {
                    const typeSum = layers.filter(l => l.type === type).reduce((sum, l) => sum + l.amount, 0);
                    const percentage = Math.round((typeSum / totalLiquid) * 100);
                    return (
                      <span key={type} className="text-[10px] font-bold px-2 py-0.5 rounded-full glass border border-border-color">
                        {getLiquidName(type)}: {percentage}%
                      </span>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Recipe details and ordering */}
          <div className="lg:col-span-4 glass p-6 rounded-2xl flex flex-col justify-between min-h-[350px]">
            <div>
              <h3 className="text-xl font-bold text-foreground flex items-center gap-2 mb-4 border-b border-border-color/30 pb-3">
                <Coffee className="h-5 w-5 text-primary" />
                2. Rețeta Preparatului
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-xs text-foreground/70">
                  <span>Cană de bază ({cupSize === "small" ? "Mică" : cupSize === "medium" ? "Medie" : "Mare"})</span>
                  <span>${basePrice.toFixed(2)}</span>
                </div>
                
                {layers.map((l, idx) => (
                  <div key={idx} className="flex justify-between text-xs text-foreground/75">
                    <span>+ {getLiquidName(l.type)} ({l.amount}ml)</span>
                    <span>${((l.amount / 25) * (l.type === "espresso" ? 1.00 : l.type === "milk" ? 0.50 : l.type === "cocoa" ? 0.75 : 0)).toFixed(2)}</span>
                  </div>
                ))}

                {syrup !== "none" && (
                  <div className="flex justify-between text-xs text-foreground/75">
                    <span>+ Sirop ({syrup === "vanilla" ? "Vanilie" : syrup === "caramel" ? "Caramel Sărat" : "Alune"})</span>
                    <span>$0.50</span>
                  </div>
                )}

                {topping !== "none" && (
                  <div className="flex justify-between text-xs text-foreground/75">
                    <span>+ Topping ({topping === "whipped-cream" ? "Frișcă" : topping === "cinnamon" ? "Scorțișoară" : "Fulgi de Cacao"})</span>
                    <span>$0.35</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              {/* Output name and actions */}
              <div className="border-t border-border-color/50 pt-4 mb-4">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-xs font-bold text-accent uppercase">Preț Estimat</span>
                  <span className="text-2xl font-black text-primary">${calculatedPrice.toFixed(2)}</span>
                </div>

                {isBrewed && (
                  <div className="mb-4 animate-fade-in">
                    <label htmlFor="brew-custom-name" className="block text-[10px] font-bold uppercase tracking-wider text-foreground/60 mb-1">Numește preparatul tău</label>
                    <input
                      id="brew-custom-name"
                      type="text"
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="Dă-i un nume..."
                      className="w-full px-3 py-1.5 rounded-lg border border-border-color bg-card-bg text-foreground text-sm font-semibold focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                {!isBrewed ? (
                  <button
                    onClick={handleBrew}
                    disabled={layers.length === 0 || isBrewing}
                    className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-primary text-white font-bold text-sm shadow-md hover:bg-primary-hover disabled:opacity-50 transition-colors"
                  >
                    {isBrewing ? (
                      <>
                        <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                        Preparare în curs...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 text-accent" />
                        Prepară Băutura
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={handleAddToCup}
                    className={`w-full h-12 flex items-center justify-center gap-2 rounded-xl font-bold text-sm shadow-md transition-all duration-300 ${
                      showSuccess ? "bg-green-600 text-white" : "bg-primary text-white hover:bg-primary-hover"
                    }`}
                  >
                    {showSuccess ? (
                      <>
                        <Check className="h-4 w-4" /> Adăugat în cană!
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" /> Adaugă în cană
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
            
          </div>
          
        </div>

      </div>
    </section>
  );
}
