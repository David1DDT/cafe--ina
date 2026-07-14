"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Plus, Check, Coffee, Sparkles } from "lucide-react";
import { menuItems, MenuItem } from "./menuData";

interface MenuProps {
  onAddItem: (item: MenuItem) => void;
  cartItems: { [id: string]: number };
}

type CategoryType = 'all' | 'coffee' | 'signature' | 'tea' | 'pastries' | 'brunch';

export default function Menu({ onAddItem, cartItems }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("all");
  const [addedItemIds, setAddedItemIds] = useState<{ [id: string]: boolean }>({});

  const categories: { value: CategoryType; label: string }[] = [
    { value: "all", label: "Toate" },
    { value: "coffee", label: "Cafea" },
    { value: "signature", label: "Semnături" },
    { value: "tea", label: "Ceai & Elixiruri" },
    { value: "pastries", label: "Patiserie" },
    { value: "brunch", label: "Brunch" },
  ];

  const filteredItems = activeCategory === "all"
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  const handleAdd = (item: MenuItem) => {
    onAddItem(item);
    setAddedItemIds(prev => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItemIds(prev => ({ ...prev, [item.id]: false }));
    }, 1000);
  };

  return (
    <section id="menu" className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-accent mb-3 block">Oferte Artizanale</span>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl mb-6 text-foreground">
            Explorează Meniul
          </h2>
          <p className="text-foreground/75 dark:text-zinc-400">
            Creat cu pasiune, precizie științifică și cele mai bune ingrediente ecologice. Găsește-ți scânteia.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat.value
                  ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
                  : "bg-mocha-light/20 text-foreground/80 hover:bg-mocha-light/40 dark:bg-mocha-dark/40 dark:hover:bg-mocha-dark/60"
              }`}
            >
              {cat.value === "signature" && <Sparkles className="h-3 w-3 inline mr-1 text-accent animate-pulse" />}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Signatures Highlight banner if Signature is selected or All is selected */}
        {(activeCategory === "all" || activeCategory === "signature") && (
          <div className="mb-16 glass rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 max-w-6xl mx-auto">
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full">
              <Image
                src="/signature.jpg"
                alt="Signature Latte & Pastry"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-mocha-dark via-mocha-dark/40 to-transparent" />
            </div>
            
            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center bg-mocha-light/10 dark:bg-mocha-dark/60">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/25 px-3 py-1 text-xs font-bold text-accent mb-6 w-fit">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Pereche de Semnătură Recomandată</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-foreground mb-4">
                Experiența Asterisk
              </h3>
              <p className="text-foreground/80 dark:text-zinc-300 leading-relaxed mb-6">
                Răsfață-te cu cel mai bun ritual de dimineață sau după-amiază. Asociază latte-ul nostru de semnătură presărat cu scorțișoară aurie <span className="text-primary font-semibold">Asterisk Latte</span> cu un croasant proaspăt copt, cald și cu unt. Notele de vanilie ecologică și scorțișoară se îmbină perfect cu untul de Normandia și bucățile bogate de ciocolată neagră.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => {
                    const lat = menuItems.find(i => i.id === "asterisk-latte");
                    const cro = menuItems.find(i => i.id === "croissant");
                    if (lat) handleAdd(lat);
                    if (cro) handleAdd(cro);
                  }}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-xs font-bold text-white shadow-md hover:bg-primary-hover transition-colors"
                >
                  <Plus className="h-4 w-4" /> Adaugă ambele în cană - $10.50
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const quantity = cartItems[item.id] || 0;
            const isAdded = addedItemIds[item.id];
            
            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between rounded-2xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                {/* Floating tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {item.tags?.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        tag === "Signature" || tag === "Best Seller"
                          ? "bg-accent/20 text-accent dark:bg-accent/10"
                          : "bg-mocha-light/40 text-foreground/70 dark:bg-mocha-dark/50 dark:text-zinc-400"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div>
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <span className="font-bold text-primary shrink-0">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  
                  <p className="text-sm text-foreground/75 dark:text-zinc-400 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Card Action */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border-color/50">
                  <span className="text-[10px] text-foreground/50 flex items-center gap-1 font-medium">
                    <Coffee className="h-3.5 w-3.5 text-primary" />
                    {item.category === "coffee" ? "Cafea" :
                     item.category === "signature" ? "Semnătură" :
                     item.category === "tea" ? "Ceai & Elixir" :
                     item.category === "pastries" ? "Patiserie" : "Brunch"}
                  </span>
                  
                  <button
                    onClick={() => handleAdd(item)}
                    className={`flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-bold transition-all duration-300 ${
                      isAdded
                        ? "bg-green-600 text-white"
                        : "bg-primary text-white hover:bg-primary-hover shadow-sm"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Adăugat!
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" /> Adaugă {quantity > 0 && `(${quantity})`}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
