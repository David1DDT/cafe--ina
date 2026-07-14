"use client";

import React, { useState } from "react";
import { Calendar as CalendarIcon, Users, MapPin, Check, Sparkles } from "lucide-react";

interface Table {
  id: string;
  name: string;
  capacity: number;
  area: "window" | "lounge" | "bar" | "garden";
  status: "available" | "booked";
  x: number; // coordinate percentage for visual map
  y: number;
  width: number;
  height: number;
  radius?: number; // if round table
}

export default function TableReservation() {
  const [partySize, setPartySize] = useState<number>(2);
  const [date, setDate] = useState<string>("2026-07-15");
  const [time, setTime] = useState<string>("10:00");
  const [selectedArea, setSelectedArea] = useState<"window" | "lounge" | "bar" | "garden">("lounge");
  const [selectedTableId, setSelectedTableId] = useState<string | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [refId, setRefId] = useState<string>("");

  const timeSlots = [
    "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"
  ];

  // Dynamic tables list
  const tables: Table[] = [
    // Window Area
    { id: "W1", name: "Fereastră 1", capacity: 2, area: "window", status: "available", x: 10, y: 30, width: 35, height: 35, radius: 18 },
    { id: "W2", name: "Fereastră 2", capacity: 2, area: "window", status: "booked", x: 10, y: 55, width: 35, height: 35, radius: 18 },
    { id: "W3", name: "Fereastră 3", capacity: 4, area: "window", status: "available", x: 10, y: 80, width: 45, height: 45 },

    // Lounge Area
    { id: "L1", name: "Canapea Lounge 1", capacity: 6, area: "lounge", status: "available", x: 45, y: 35, width: 70, height: 50 },
    { id: "L2", name: "Colț Confortabil", capacity: 4, area: "lounge", status: "available", x: 45, y: 70, width: 55, height: 55, radius: 27 },

    // Bar Counter
    { id: "B1", name: "Scaun Bar 1", capacity: 1, area: "bar", status: "available", x: 85, y: 25, width: 25, height: 25, radius: 12 },
    { id: "B2", name: "Scaun Bar 2", capacity: 1, area: "bar", status: "booked", x: 85, y: 40, width: 25, height: 25, radius: 12 },
    { id: "B3", name: "Scaun Bar 3", capacity: 1, area: "bar", status: "available", x: 85, y: 55, width: 25, height: 25, radius: 12 },
    { id: "B4", name: "Scaun Bar 4", capacity: 1, area: "bar", status: "available", x: 85, y: 70, width: 25, height: 25, radius: 12 },

    // Garden Terrace
    { id: "G1", name: "Masă Grădină 1", capacity: 4, area: "garden", status: "available", x: 45, y: 5, width: 50, height: 40 },
    { id: "G2", name: "Terasă Grădină", capacity: 8, area: "garden", status: "booked", x: 15, y: 5, width: 90, height: 45 }
  ];

  const handleTableSelect = (table: Table) => {
    if (table.status === "booked") return;
    if (table.capacity < partySize) return; // table too small
    setSelectedTableId(table.id);
    setSelectedArea(table.area);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTableId || !customerName || !customerEmail) return;
    setRefId(`CFI-${Math.floor(Math.random() * 90000) + 10000}`);
    setBookingConfirmed(true);
  };

  const handleResetBooking = () => {
    setBookingConfirmed(false);
    setSelectedTableId(null);
    setCustomerName("");
    setCustomerEmail("");
    setRefId("");
  };

  // Find currently selected table
  const currentTable = tables.find(t => t.id === selectedTableId);

  return (
    <section id="reserve" className="py-24 bg-mocha-light/20 dark:bg-mocha-dark/10 border-t border-border-color/30">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-accent mb-3 block">Biroul de Rezervări</span>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl mb-6 text-foreground">
            Rezervă-ți un Loc
          </h2>
          <p className="text-foreground/75 dark:text-zinc-400">
            Selectează data, ora și numărul de persoane dorite, apoi apasă pe harta noastră interactivă pentru a alege masa exactă.
          </p>
        </div>

        {!bookingConfirmed ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            
            {/* Left side: Reservation Form and Info */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <h3 className="text-xl font-bold text-foreground flex items-center gap-2 border-b border-border-color/30 pb-3">
                <Users className="h-5 w-5 text-primary" />
                1. Detalii Rezervare
              </h3>

              <form onSubmit={handleBook} className="space-y-4">
                {/* Party Size */}
                <div>
                  <label htmlFor="reserve-party-size" className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Număr de Persoane</label>
                  <div className="relative">
                    <select
                      id="reserve-party-size"
                      value={partySize}
                      onChange={(e) => {
                        setPartySize(Number(e.target.value));
                        setSelectedTableId(null); // Reset table selection
                      }}
                      className="w-full px-4 py-2.5 pl-10 rounded-xl border border-border-color bg-card-bg text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                        <option key={n} value={n}>{n} {n === 1 ? 'Persoană' : 'Persoane'}</option>
                      ))}
                    </select>
                    <Users className="absolute left-3.5 top-3.5 h-4 w-4 text-foreground/45 pointer-events-none" />
                  </div>
                </div>

                {/* Date Selection */}
                <div>
                  <label htmlFor="reserve-date" className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Selectează Data</label>
                  <div className="relative">
                    <input
                      id="reserve-date"
                      type="date"
                      value={date}
                      min="2026-07-14"
                      max="2026-08-14"
                      onChange={(e) => { setDate(e.target.value); setSelectedTableId(null); }}
                      className="w-full px-4 py-2.5 pl-10 rounded-xl border border-border-color bg-card-bg text-foreground text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      required
                    />
                    <CalendarIcon className="absolute left-3.5 top-3.5 h-4 w-4 text-foreground/45 pointer-events-none" />
                  </div>
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-foreground/70 mb-2">Interval Orar</label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => { setTime(slot); setSelectedTableId(null); }}
                        className={`py-2 text-[10px] font-bold rounded-lg border transition-all duration-300 ${
                          time === slot
                            ? "bg-primary text-white border-primary shadow-sm"
                            : "border-border-color bg-card-bg text-foreground/80 hover:bg-mocha-light/20"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Personal Information */}
                <div className="border-t border-border-color/30 pt-4 mt-4 space-y-4">
                  <h4 className="text-sm font-bold text-foreground">Date de Contact</h4>
                  
                  <div>
                    <label htmlFor="reserve-name" className="block text-[10px] font-bold uppercase tracking-wider text-foreground/60 mb-1">Numele Tău</label>
                    <input
                      id="reserve-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Popescu Ion"
                      className="w-full px-4 py-2 rounded-xl border border-border-color bg-card-bg text-foreground text-sm focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="reserve-email" className="block text-[10px] font-bold uppercase tracking-wider text-foreground/60 mb-1">Adresă de Email</label>
                    <input
                      id="reserve-email"
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="ion@exemplu.com"
                      className="w-full px-4 py-2 rounded-xl border border-border-color bg-card-bg text-foreground text-sm focus:outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Book Action */}
                <button
                  type="submit"
                  disabled={!selectedTableId || !customerName || !customerEmail}
                  className="w-full h-12 flex items-center justify-center gap-2 rounded-xl bg-primary text-white font-bold text-sm shadow-md hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 mt-6"
                >
                  <Sparkles className="h-4 w-4 text-accent" />
                  Confirmă Rezervarea Mesei
                </button>
              </form>
            </div>

            {/* Right side: Interactive Floor Map */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="flex justify-between items-center border-b border-border-color/30 pb-3">
                <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-accent" />
                  2. Alege Locul pe Hartă
                </h3>
                {selectedTableId && (
                  <span className="text-xs font-bold text-primary">
                    Selectat: {currentTable?.name} ({currentTable?.capacity} locuri)
                  </span>
                )}
              </div>

              {/* Map Legend */}
              <div className="flex gap-4 text-xs font-semibold justify-center py-2 bg-mocha-light/10 dark:bg-mocha-dark/40 rounded-xl">
                <span className="flex items-center gap-1.5 text-foreground/60">
                  <span className="h-3.5 w-3.5 rounded bg-card-bg border border-border-color" />
                  Disponibil
                </span>
                <span className="flex items-center gap-1.5 text-foreground/60">
                  <span className="h-3.5 w-3.5 rounded bg-red-800/20 border border-red-800/40" />
                  Rezervat
                </span>
                <span className="flex items-center gap-1.5 text-foreground/60">
                  <span className="h-3.5 w-3.5 rounded bg-primary/20 border-2 border-primary" />
                  Selectat
                </span>
                <span className="flex items-center gap-1.5 text-foreground/60">
                  <span className="h-3.5 w-3.5 rounded bg-zinc-400/20 border border-zinc-400/40 opacity-40" />
                  Locuri insuficiente
                </span>
              </div>

              {/* Interactive Floor Plan Container */}
              <div className="relative aspect-[4/3] w-full border-2 border-border-color rounded-3xl bg-card-bg/10 backdrop-blur-sm overflow-hidden p-6 select-none shadow-inner">
                {/* Bar counter background block */}
                <div className="absolute top-[20%] right-[3%] w-[12%] h-[60%] border-l-4 border-t-4 border-b-4 border-dashed border-border-color bg-mocha-light/20 dark:bg-mocha-dark/60 rounded-l-2xl flex items-center justify-center">
                  <span className="text-[10px] font-bold text-foreground/40 rotate-90 uppercase tracking-widest">Bar Cafea</span>
                </div>
                
                {/* Street Window Label */}
                <div className="absolute left-[2%] top-[25%] bottom-[25%] border-r border-dashed border-border-color w-[1px] flex flex-col justify-center items-center">
                  <span className="text-[8px] font-bold text-foreground/30 -rotate-90 uppercase tracking-widest whitespace-nowrap">Vedere la Bulevard (Fereastră)</span>
                </div>

                {/* Garden Label */}
                <div className="absolute top-[1%] left-[25%] right-[25%] border-b border-dashed border-border-color h-[1px] flex justify-center items-center">
                  <span className="text-[8px] font-bold text-foreground/30 uppercase tracking-widest whitespace-nowrap">Intrare Terasă Grădină</span>
                </div>

                {/* Render Interactive Tables */}
                {tables.map((table) => {
                  const isBooked = table.status === "booked";
                  const isTooSmall = table.capacity < partySize;
                  const isSelected = selectedTableId === table.id;

                  let buttonClass = "";
                  if (isBooked) {
                    buttonClass = "bg-red-800/10 border border-red-800/30 text-red-500 cursor-not-allowed";
                  } else if (isTooSmall) {
                    buttonClass = "bg-zinc-400/10 border border-zinc-400/20 text-zinc-400 opacity-40 cursor-not-allowed";
                  } else if (isSelected) {
                    buttonClass = "bg-primary/20 border-2 border-primary text-primary shadow-lg animate-pulse-glow";
                  } else {
                    buttonClass = "bg-card-bg border border-border-color text-foreground hover:scale-105 hover:border-primary transition-all";
                  }

                  return (
                    <button
                      key={table.id}
                      type="button"
                      disabled={isBooked || isTooSmall}
                      onClick={() => handleTableSelect(table)}
                      style={{
                        position: "absolute",
                        left: `${table.x}%`,
                        top: `${table.y}%`,
                        width: `${table.width}px`,
                        height: `${table.height}px`,
                        borderRadius: table.radius ? "50%" : "8px"
                      }}
                      className={`flex flex-col items-center justify-center text-[10px] font-black uppercase transition-all duration-300 ${buttonClass} touch-target-expand`}
                      title={`${table.name} (Capacitate: ${table.capacity})`}
                      aria-label={`${table.name} (${table.capacity} locuri)${isBooked ? ' - Ocupat' : isTooSmall ? ' - Capacitate prea mică' : ''}`}
                      aria-pressed={isSelected}
                    >
                      <span>{table.id}</span>
                      <span className="text-[7px] font-bold block leading-none">{table.capacity}p</span>
                      {isSelected && <span className="absolute -top-1 -right-1 text-accent">*</span>}
                    </button>
                  );
                })}
              </div>

              <div className="text-[11px] text-foreground/60 leading-relaxed italic text-center">
                * Nu este nevoie de glisare sau zoom. Apăsarea directă pe codul mesei înregistrează selecția instantaneu.
              </div>
            </div>

          </div>
        ) : (
          /* Success Ticket */
          <div className="max-w-md mx-auto glass rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
            <div className="bg-primary p-6 text-white text-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/20 mb-3">
                <Check className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold">Rezervare Confirmată</h3>
              <p className="text-xs text-white/80 mt-1">Referință: #{refId}</p>
            </div>
            
            <div className="p-6 space-y-4 text-foreground bg-mocha-light/10 dark:bg-[#120b08]">
              <div className="flex justify-between border-b border-border-color/30 pb-3 text-sm">
                <span className="font-semibold text-foreground/70">Nume Oaspete:</span>
                <span className="font-bold text-foreground">{customerName}</span>
              </div>
              
              <div className="flex justify-between border-b border-border-color/30 pb-3 text-sm">
                <span className="font-semibold text-foreground/70">Număr Persoane:</span>
                <span className="font-bold text-foreground">{partySize} persoane</span>
              </div>

              <div className="flex justify-between border-b border-border-color/30 pb-3 text-sm">
                <span className="font-semibold text-foreground/70">Loc Selectat:</span>
                <span className="font-bold text-primary">{currentTable?.name} ({selectedArea === "window" ? "FEREASTRĂ" : selectedArea === "lounge" ? "LOUNGE" : selectedArea === "bar" ? "BAR" : "GRĂDINĂ"})</span>
              </div>

              <div className="flex justify-between border-b border-border-color/30 pb-3 text-sm">
                <span className="font-semibold text-foreground/70">Data & Ora:</span>
                <span className="font-bold text-foreground">{date} la ora {time}</span>
              </div>
              
              <div className="text-[11px] text-foreground/70 leading-relaxed text-center pt-2">
                O invitație de calendar și detaliile de confirmare au fost trimise la <span className="font-semibold">{customerEmail}</span>. Mesele sunt rezervate timp de cel mult 15 minute peste ora programată.
              </div>

              <button
                onClick={handleResetBooking}
                className="w-full py-2.5 rounded-xl border border-primary text-primary hover:bg-primary hover:text-white font-bold text-xs transition-colors duration-300 mt-4"
              >
                Modifică sau Rezervă o altă masă
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
