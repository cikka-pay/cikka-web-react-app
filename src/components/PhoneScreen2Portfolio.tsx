import React from "react";
import {
  ArrowRight,
  BarChart3,
  ChevronRight,
  CreditCard,
  Gift,
  Home,
  Plus,
  ReceiptText,
  ShoppingBag,
  Sparkles,
  Trophy,
} from "lucide-react";

interface PhoneScreen2PortfolioProps {
  compact?: boolean;
}

const breakdownBars = [
  { label: "Dining", pct: "40%", heightClass: "h-11 sm:h-12", barClass: "bg-[#7c4dff]" },
  { label: "Bills", pct: "30%", heightClass: "h-8 sm:h-9", barClass: "bg-[#4a475c]" },
  { label: "Travel", pct: "15%", heightClass: "h-5 sm:h-5.5", barClass: "bg-[#3d3a4d]" },
  { label: "Mall", pct: "10%", heightClass: "h-3.5 sm:h-4", barClass: "bg-[#353244]" },
  { label: "Other", pct: "5%", heightClass: "h-2", barClass: "bg-[#b4b7c5]" },
];

export function PhoneScreen2Portfolio({ compact = false }: PhoneScreen2PortfolioProps) {
  return (
    <div
      className={`relative w-full h-full flex flex-col justify-between select-none overflow-hidden text-white ${
        compact ? "text-[11px]" : ""
      }`}
      style={{
        background: "linear-gradient(180deg, #0d0d12 0%, #09090d 100%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Safe Area Notch Clearance */}
      <div className="h-8 sm:h-9 shrink-0 pointer-events-none" />

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-between px-3 sm:px-3.5 pb-2.5 sm:pb-3 overflow-hidden">
        {/* 1. Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9.5px] sm:text-[10.5px] text-white/45 leading-tight m-0">
              Hello,
            </p>
            <h2 className="text-[15px] sm:text-[17px] font-bold text-white tracking-[-0.02em] leading-tight m-0">
              Kunal Shah!
            </h2>
          </div>
          <div className="w-7.5 h-7.5 sm:w-8 sm:h-8 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-[10px] sm:text-[11px] font-bold text-white/90">
            KS
          </div>
        </div>

        {/* 2. Axis Magnus Card */}
        <div
          className="relative w-full aspect-[1.6/1] rounded-[15px] sm:rounded-[16px] overflow-hidden border border-white/[0.1] shadow-[0_10px_28px_rgba(0,0,0,0.6)]"
          style={{ background: "#050507" }}
        >
          <img
            src="/axis-magnus-card.jpg"
            alt="Axis Bank Magnus Card"
            className="absolute inset-0 w-full h-full object-cover scale-[1.03]"
          />
          {/* Silver EMV Chip */}
          <img
            src="/silver-chip.png"
            alt="EMV Chip"
            className="absolute left-[12.5%] top-[32%] w-[16.5%] h-auto rounded-[5px] bg-black z-10 pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, transparent 45%, rgba(5,5,7,0.85) 100%)",
            }}
          />

          {/* Bottom-left Total Due (masks MAGNUS & contactless icon) */}
          <div className="relative z-10 h-full flex flex-col justify-end">
            <div
              className="w-fit rounded-tr-[14px] px-3.5 pt-4 pb-2.5 sm:px-4 sm:pt-4.5 sm:pb-3"
              style={{
                background:
                  "radial-gradient(ellipse at 25% 75%, #000000 72%, rgba(0,0,0,0.95) 88%, transparent 100%)",
              }}
            >
              <p className="text-[8.5px] sm:text-[9.5px] text-white/65 font-medium m-0 leading-tight">
                Total Due
              </p>
              <p className="text-[16px] sm:text-[18px] font-extrabold text-white font-['Poppins',sans-serif] tracking-[-0.02em] leading-tight mt-0.5 m-0">
                ₹45,230
              </p>
            </div>
          </div>
        </div>

        {/* 3. Three Action Cards Row */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {/* Pay Bill */}
          <div className="rounded-[12px] sm:rounded-[13px] bg-white/[0.04] border border-white/[0.08] p-2 sm:p-2.5 flex flex-col justify-between gap-2">
            <ReceiptText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/80 stroke-[1.8]" />
            <div className="flex items-end justify-between gap-1">
              <div className="leading-tight">
                <p className="text-[8px] sm:text-[8.5px] text-white/55 m-0">Pay</p>
                <p className="text-[9.5px] sm:text-[10.5px] font-bold text-white m-0">Bill</p>
              </div>
              <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-white/[0.08] flex items-center justify-center shrink-0">
                <ArrowRight className="w-2.5 h-2.5 text-white/80" />
              </span>
            </div>
          </div>

          {/* Add Card (Highlighted) */}
          <div className="rounded-[12px] sm:rounded-[13px] bg-purple-500/[0.08] border border-purple-400/35 p-2 sm:p-2.5 flex flex-col justify-between gap-2">
            <CreditCard className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-300 stroke-[1.8]" />
            <div className="flex items-end justify-between gap-1">
              <div className="leading-tight">
                <p className="text-[8px] sm:text-[8.5px] text-white/60 m-0">Add</p>
                <p className="text-[9.5px] sm:text-[10.5px] font-bold text-white m-0">Card</p>
              </div>
              <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-purple-400/20 flex items-center justify-center shrink-0">
                <ArrowRight className="w-2.5 h-2.5 text-purple-200" />
              </span>
            </div>
          </div>

          {/* View Rewards */}
          <div className="rounded-[12px] sm:rounded-[13px] bg-white/[0.04] border border-white/[0.08] p-2 sm:p-2.5 flex flex-col justify-between gap-2">
            <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/80 stroke-[1.8]" />
            <div className="flex items-end justify-between gap-1">
              <div className="leading-tight">
                <p className="text-[8px] sm:text-[8.5px] text-white/55 m-0">View</p>
                <p className="text-[9.5px] sm:text-[10.5px] font-bold text-white m-0">Rewards</p>
              </div>
              <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-white/[0.08] flex items-center justify-center shrink-0">
                <ArrowRight className="w-2.5 h-2.5 text-white/80" />
              </span>
            </div>
          </div>
        </div>

        {/* 4. CI Points & Cashback Saved */}
        <div className="rounded-[12px] sm:rounded-[13px] bg-white/[0.04] border border-white/[0.08] px-2.5 py-2 sm:px-3 sm:py-2.5 space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span className="text-[9px] sm:text-[10px] text-white/60 font-medium">
                CI Points Earned
              </span>
            </div>
            <div className="flex items-center gap-1 text-[9.5px] sm:text-[10.5px] font-bold text-white">
              <span>14,850 Pts</span>
              <ChevronRight className="w-3 h-3 text-white/40" />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full border border-white/35 flex items-center justify-center text-[7px] text-white/60">
                •
              </span>
              <span className="text-[9px] sm:text-[10px] text-white/60 font-medium">
                Cashback Saved
              </span>
            </div>
            <div className="flex items-center gap-1 text-[9.5px] sm:text-[10.5px] font-bold text-white">
              <span>₹3,712.00</span>
              <ChevronRight className="w-3 h-3 text-white/40" />
            </div>
          </div>
        </div>

        {/* 5. Rewards Breakdown */}
        <div className="rounded-[13px] sm:rounded-[14px] bg-white/[0.04] border border-white/[0.08] px-2.5 py-2 sm:px-3 sm:py-2.5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-[9.5px] sm:text-[10.5px] font-bold text-white">
                Rewards Breakdown
              </span>
            </div>
            <span className="flex items-center gap-0.5 text-[8.5px] sm:text-[9px] font-semibold text-purple-300">
              View Details <ChevronRight className="w-2.5 h-2.5" />
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1.5 items-end pt-1">
            {breakdownBars.map((bar) => (
              <div key={bar.label} className="flex flex-col items-center gap-1">
                <span className="text-[8px] sm:text-[8.5px] font-medium text-white/75">
                  {bar.pct}
                </span>
                <div className={`w-full rounded-[4px] ${bar.heightClass} ${bar.barClass}`} />
                <span className="text-[7.5px] sm:text-[8px] text-white/45">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Bottom Navigation Bar */}
        <div className="flex items-center gap-2.5 pt-1">
          <div className="flex-1 flex items-center justify-between rounded-full bg-white/[0.06] border border-white/[0.08] p-1.5">
            <div className="px-4.5 py-2 rounded-full bg-white text-[#09090d] flex items-center justify-center">
              <Home className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="px-3 py-2 text-white/45 flex items-center justify-center">
              <CreditCard className="w-4 h-4" />
            </div>
            <div className="px-3 py-2 text-white/45 flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div className="px-3 py-2 text-white/45 flex items-center justify-center">
              <Gift className="w-4 h-4" />
            </div>
          </div>

          <div className="w-10 h-10 sm:w-10.5 sm:h-10.5 rounded-full bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/85 shrink-0">
            <Plus className="w-4.5 h-4.5" />
          </div>
        </div>
      </div>
    </div>
  );
}
