"use client";

import React, { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, Coffee, Check, Sparkles } from "lucide-react";

export interface CartItem {
  id: string; // standard menu ID or custom brew unique ID
  name: string;
  price: number;
  description?: string;
  quantity: number;
  isCustom?: boolean;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function Cart({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartProps) {
  const [isCheckingOut, setIsCheckingOut] = useState<boolean>(false);
  const [checkoutComplete, setCheckoutComplete] = useState<boolean>(false);
  const [phoneNumber, setPhoneNumber] = useState<string>("");

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutComplete(true);
    }, 2000);
  };

  const handleResetCart = () => {
    onClearCart();
    setCheckoutComplete(false);
    setPhoneNumber("");
    onClose();
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
      />

      {/* Cart Slider Panel */}
      <div className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-background border-l border-border-color/30 z-50 flex flex-col shadow-2xl animate-slide-in">
        
        {/* Header */}
        <div className="p-6 border-b border-border-color/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-black text-foreground">Cana Ta</h3>
            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">
              {items.reduce((sum, item) => sum + item.quantity, 0)} {items.reduce((sum, item) => sum + item.quantity, 0) === 1 ? 'Produs' : 'Produse'}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-mocha-light/20 text-foreground/60 hover:text-foreground transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {checkoutComplete ? (
            /* Checkout Success screen */
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6 animate-fade-in py-8">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-white shadow-lg animate-bounce mb-2">
                <Check className="h-8 w-8" />
              </div>
              
              <div>
                <h4 className="text-xl font-bold text-foreground">Comandă Trimisă!</h4>
                <p className="text-xs text-foreground/70 mt-1.5 max-w-xs mx-auto">
                  Băuturile și produsele tale de patiserie sunt în curs de preparare. Îți vom trimite notificări prin SMS pe telefon.
                </p>
              </div>

              <div className="glass p-4 rounded-xl text-left w-full space-y-2 border border-border-color text-xs">
                <div className="font-bold border-b border-border-color/30 pb-2 text-foreground flex justify-between">
                  <span>Rezumatul Comenzii</span>
                  <span>Total: ${total.toFixed(2)}</span>
                </div>
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-foreground/75">
                    <span>{item.quantity}x {item.name}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={handleResetCart}
                className="w-full py-3 rounded-xl bg-primary text-white hover:bg-primary-hover font-bold text-sm transition-colors"
              >
                Golește coșul & Continuă navigarea
              </button>
            </div>
          ) : items.length === 0 ? (
            /* Empty Cart */
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-8">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
                <Coffee className="h-8 w-8" />
              </div>
              <h4 className="font-bold text-foreground">Cana ta este goală</h4>
              <p className="text-xs text-foreground/60 max-w-[220px]">
                Răsfoiește selecția noastră sau creează un amestec personalizat în Laboratorul Brew pentru a începe.
              </p>
            </div>
          ) : (
            /* Items List */
            <div className="space-y-4">
              {items.map((item) => (
                <div 
                  key={item.id}
                  className="flex gap-4 p-4 rounded-xl border border-border-color/30 bg-mocha-light/5 dark:bg-mocha-dark/30 hover:border-primary/20 transition-all"
                >
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start gap-4">
                      <h4 className="font-bold text-sm text-foreground leading-tight">{item.name}</h4>
                      <span className="font-bold text-sm text-primary shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    {item.description && (
                      <p className="text-[10px] text-foreground/60 leading-normal line-clamp-2">
                        {item.description}
                      </p>
                    )}
                    {item.isCustom && (
                      <span className="inline-flex items-center gap-1 rounded bg-accent/20 px-1.5 py-0.5 text-[8px] font-bold text-accent">
                        <Sparkles className="h-2 w-2" /> Rețetă Personalizată
                      </span>
                    )}

                    {/* Quantity Selector and Trash */}
                    <div className="flex items-center justify-between pt-3">
                      <div className="flex items-center border border-border-color/50 rounded-lg overflow-hidden h-7 bg-card-bg">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="px-2 text-foreground/60 hover:text-primary transition-colors text-xs font-black"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-foreground min-w-[20px] text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="px-2 text-foreground/60 hover:text-primary transition-colors text-xs font-black"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-foreground/45 hover:text-red-500 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Billing Details */}
        {items.length > 0 && !checkoutComplete && (
          <div className="p-6 border-t border-border-color/30 space-y-4 bg-mocha-light/10 dark:bg-[#120b08]">
            <div className="space-y-1.5 text-xs text-foreground/80">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Taxă estimată (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-black text-foreground pt-1.5 border-t border-border-color/30">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Simulating checkout */}
            <form onSubmit={handleCheckout} className="pt-2 space-y-3">
              <div>
                <label htmlFor="cart-phone" className="block text-[9px] font-bold uppercase tracking-wider text-foreground/60 mb-1">Număr de telefon pentru SMS ridicare</label>
                <input
                  id="cart-phone"
                  type="tel"
                  placeholder="+40 700 000 000"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-border-color bg-card-bg text-foreground focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isCheckingOut || !phoneNumber}
                className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-primary text-white font-bold text-sm shadow-md hover:bg-primary-hover disabled:opacity-50 transition-colors"
              >
                {isCheckingOut ? (
                  <>
                    <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                    Se procesează comanda...
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" /> Trimite comanda bariatului
                  </>
                )}
              </button>
            </form>
          </div>
        )}

      </div>
    </>
  );
}
