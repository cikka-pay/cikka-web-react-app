import React, { useState, useEffect } from "react";
import {
  Receipt,
  CreditCard,
  Trophy,
  ArrowRight,
  Sparkles,
  ChevronRight,
  BarChart3,
  Home,
  ShoppingBag,
  Gift,
  Plus,
  Wifi,
} from "lucide-react";

interface PhoneScreen2PortfolioProps {
  compact?: boolean;
}

const breakdownBars = [
  { pct: "40%", height: "62%", bg: "linear-gradient(180deg, #9366F5 0%, #6D3FD1 100%)", label: "Dining" },
  { pct: "30%", height: "42%", bg: "#444254", label: "Bills" },
  { pct: "15%", height: "26%", bg: "#3B394A", label: "Travel" },
  { pct: "10%", height: "19%", bg: "#333140", label: "Mall" },
  { pct: "5%", height: "12%", bg: "#9CA3AF", label: "Other" },
];

export function PhoneScreen2Portfolio({ compact = false }: PhoneScreen2PortfolioProps) {
  const [activeAction, setActiveAction] = useState<string>("Card");

  return (
    <div className="relative w-full h-full flex flex-col justify-between select-none overflow-hidden bg-[#09090c] text-white">
      {/* Main Content */}
      <div className={`flex-1 flex flex-col justify-between ${compact ? "pt-7 px-2.5 pb-1.5 gap-1.5" : "pt-9 sm:pt-10 px-3.5 sm:px-4 pb-2 gap-2.5"}`}>
        {/* 1. Header: Hello, Kunal Shah! + KS */}
        <div className="flex items-center justify-between">
          <div className="text-left leading-tight">
            <span className={`block ${compact ? "text-[8px]" : "text-[11px] sm:text-[12px]"} text-zinc-400 font-normal`}>
              Hello,
            </span>
            <span className={`block ${compact ? "text-[11px]" : "text-[16px] sm:text-[18px]"} font-bold text-white tracking-tight`}>
              Kunal Shah!
            </span>
          </div>
          <div
            className={`${compact ? "w-6 h-6 text-[8px]" : "w-8 h-8 sm:w-9 sm:h-9 text-[11px]"
              } rounded-full bg-[#141419] border border-white/10 flex items-center justify-center font-semibold text-zinc-200`}
          >
            KS
          </div>
        </div>

        {/* 2. Hero Card (Exact Official Axis Bank Magnus Card Image + Ambient Glow Behind) */}
        <div className="relative w-full">
          {/* Subtle Ambient Glow Behind Card */}
          <div
            className="pointer-events-none absolute -inset-2 rounded-[24px] opacity-60 blur-xl"
            style={{
              background:
                "radial-gradient(circle at 55% 50%, rgba(190, 24, 93, 0.45) 0%, rgba(124, 58, 237, 0.22) 55%, transparent 80%)",
            }}
          />
          <div
            className={`relative w-full rounded-[16px] sm:rounded-[18px] overflow-hidden bg-[#050507] ${compact ? "h-[106px]" : "h-[158px] sm:h-[176px]"
              }`}
          >
            <img
              src="/axis-magnus-card.jpg"
              alt="Axis Bank Magnus Credit Card"
              className="w-full h-full object-cover object-center scale-[1.03]"
            />
            <img
              src="/silver-chip.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-[11.2%] top-[31.5%] w-[16.8%] aspect-[1.16/1] rounded-[4px] bg-[#050507] object-cover"
            />
            {/* Cover bottom-left MAGNUS + contactless & show Total Due ₹45,230 */}
            <div
              className={`absolute left-0 bottom-0 bg-[#000000] flex flex-col justify-end ${
                compact ? "px-2.5 py-1.5" : "px-3.5 sm:px-4 py-2.5"
              }`}
            >
              <span className={`block ${compact ? "text-[6.5px]" : "text-[9.5px] sm:text-[10.5px]"} text-zinc-400 font-medium leading-none`}>
                Total Due
              </span>
              <span className={`block ${compact ? "text-[13px] mt-0.5" : "text-[18px] sm:text-[21px] mt-1"} font-bold text-white tracking-tight tabular-nums leading-none`}>
                ₹45,230
              </span>
            </div>
          </div>
        </div>

        {/* 3. 3 Action Cards (Pay Bill, Add Card, View Rewards) */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {[
            { top: "Pay", bottom: "Bill", Icon: Receipt, iconColor: "text-zinc-300" },
            { top: "Add", bottom: "Card", Icon: CreditCard, iconColor: "text-purple-400" },
            { top: "View", bottom: "Rewards", Icon: Trophy, iconColor: "text-zinc-300" },
          ].map(({ top, bottom, Icon, iconColor }) => {
            const isSelected = activeAction === bottom;
            return (
              <button
                key={bottom}
                type="button"
                onClick={() => setActiveAction(bottom)}
                className={`rounded-2xl bg-[#131318] border ${isSelected ? "border-purple-400/35" : "border-white/[0.07]"
                  } ${compact ? "p-2" : "p-2.5 sm:p-3"} text-left flex flex-col justify-between cursor-pointer transition-colors`}
              >
                <Icon className={`${compact ? "w-3 h-3" : "w-4 h-4"} ${iconColor}`} />
                <div className={`flex items-end justify-between ${compact ? "mt-2" : "mt-3"}`}>
                  <div className="leading-tight">
                    <span className={`block ${compact ? "text-[6.5px]" : "text-[9.5px] sm:text-[10px]"} text-zinc-300`}>
                      {top}
                    </span>
                    <span className={`block ${compact ? "text-[7px]" : "text-[10px] sm:text-[11px]"} font-semibold text-white`}>
                      {bottom}
                    </span>
                  </div>
                  <div
                    className={`${compact ? "w-3.5 h-3.5" : "w-5 h-5"
                      } rounded-full bg-white/[0.07] flex items-center justify-center`}
                  >
                    <ArrowRight className={`${compact ? "w-2 h-2" : "w-2.5 h-2.5"} ${isSelected ? "text-purple-300" : "text-zinc-400"}`} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* 4. Summary Strip */}
        <div className={`rounded-2xl bg-[#131318] border border-white/[0.07] ${compact ? "px-2.5 py-1.5" : "px-3.5 py-2.5"} space-y-1.5`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Sparkles className={`${compact ? "w-2.5 h-2.5" : "w-3 h-3"} text-purple-400`} />
              <span className={`${compact ? "text-[7px]" : "text-[10px] sm:text-[11px]"} text-zinc-400`}>
                CI Points Earned
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className={`${compact ? "text-[7.5px]" : "text-[11px] sm:text-[12px]"} font-semibold text-white tabular-nums`}>
                14,850 Pts
              </span>
              <ChevronRight className={`${compact ? "w-2.5 h-2.5" : "w-3 h-3"} text-zinc-500`} />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className={`${compact ? "text-[7px]" : "text-[10px]"} text-zinc-400`}>◎</span>
              <span className={`${compact ? "text-[7px]" : "text-[10px] sm:text-[11px]"} text-zinc-400`}>
                Cashback Saved
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className={`${compact ? "text-[7.5px]" : "text-[11px] sm:text-[12px]"} font-semibold text-white tabular-nums`}>
                ₹3,712.00
              </span>
              <ChevronRight className={`${compact ? "w-2.5 h-2.5" : "w-3 h-3"} text-zinc-500`} />
            </div>
          </div>
        </div>

        {/* 5. Rewards Breakdown */}
        <div className={`rounded-2xl bg-[#131318] border border-white/[0.07] ${compact ? "p-2" : "p-2.5 sm:p-3"} flex flex-col justify-between`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <BarChart3 className={`${compact ? "w-2.5 h-2.5" : "w-3.5 h-3.5"} text-purple-400`} />
              <span className={`${compact ? "text-[7.5px]" : "text-[11px] sm:text-[12px]"} font-semibold text-white`}>
                Rewards Breakdown
              </span>
            </div>
            <span className={`${compact ? "text-[6.5px]" : "text-[9.5px]"} text-purple-300 flex items-center gap-0.5`}>
              View Details <ChevronRight className="w-2.5 h-2.5" />
            </span>
          </div>

          <div className={`grid grid-cols-5 gap-1.5 items-end ${compact ? "h-12 mt-1" : "h-16 sm:h-20 mt-2"}`}>
            {breakdownBars.map((bar) => (
              <div key={bar.label} className="h-full flex flex-col items-center justify-end gap-1">
                <span className={`${compact ? "text-[6px]" : "text-[8.5px] sm:text-[9.5px]"} text-zinc-300 font-medium`}>
                  {bar.pct}
                </span>
                <div
                  className="w-full rounded-md"
                  style={{ height: bar.height, background: bar.bg }}
                />
                <span className={`${compact ? "text-[6px]" : "text-[8.5px] sm:text-[9.5px]"} text-zinc-400`}>
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6. Floating Bottom Nav Dock + Plus Button */}
      <div className={`flex items-center gap-2 ${compact ? "px-2.5 pb-2 pt-1" : "px-3.5 sm:px-4 pb-3 pt-1.5"}`}>
        <div
          className={`flex-1 rounded-full bg-[#272730] border border-white/[0.08] grid grid-cols-4 items-center ${compact ? "p-0.5 h-7" : "p-1 h-10 sm:h-11"
            }`}
        >
          {[
            { label: "Home", Icon: Home, active: true },
            { label: "Pay", Icon: CreditCard, active: false },
            { label: "Mall", Icon: ShoppingBag, active: false },
            { label: "Rewards", Icon: Gift, active: false },
          ].map(({ label, Icon, active }) => (
            <div
              key={label}
              className={`h-full rounded-full flex items-center justify-center ${active ? "bg-white text-[#18181b] shadow-sm" : "text-zinc-400"
                }`}
            >
              <Icon className={compact ? "w-3 h-3" : "w-4 h-4"} />
            </div>
          ))}
        </div>
        <div
          className={`${compact ? "w-7 h-7" : "w-10 h-10 sm:w-11 sm:h-11"
            } rounded-full bg-[#272730] border border-white/[0.08] flex items-center justify-center text-white shrink-0`}
        >
          <Plus className={compact ? "w-3.5 h-3.5" : "w-4.5 h-4.5"} />
        </div>
      </div>
    </div>
  );
}
