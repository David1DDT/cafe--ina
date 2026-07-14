"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import BrewCustomizer from "@/components/BrewCustomizer";
import VibeSelector from "@/components/VibeSelector";
import TableReservation from "@/components/TableReservation";
import Footer from "@/components/Footer";
import Cart, { CartItem } from "@/components/Cart";
import { MenuItem } from "@/components/menuData";

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const handleAddItem = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: item.id,
          name: item.name,
          price: item.price,
          description: item.description,
          quantity: 1,
          isCustom: false,
        },
      ];
    });
  };

  const handleAddCustomItem = (name: string, price: number, description: string) => {
    const customId = `custom-${Date.now()}`;
    setCart((prev) => [
      ...prev,
      {
        id: customId,
        name,
        price,
        description,
        quantity: 1,
        isCustom: true,
      },
    ]);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Convert cart state to quantity map for Menu display
  const cartQuantities = cart.reduce<{ [id: string]: number }>((acc, item) => {
    acc[item.id] = item.quantity;
    return acc;
  }, {});

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <Navbar 
        cartItemCount={totalCartCount} 
        onCartToggle={() => setIsCartOpen(!isCartOpen)} 
      />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Story Section */}
        <About />

        {/* Menu Section */}
        <Menu 
          onAddItem={handleAddItem} 
          cartItems={cartQuantities} 
        />

        {/* Brew Customizer Section */}
        <BrewCustomizer 
          onAddCustomItem={handleAddCustomItem} 
        />

        {/* Vibe Selector Section */}
        <VibeSelector 
          onAddItem={handleAddItem} 
        />

        {/* Table Booking Section */}
        <TableReservation />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sliding Cart Drawer Overlay */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
