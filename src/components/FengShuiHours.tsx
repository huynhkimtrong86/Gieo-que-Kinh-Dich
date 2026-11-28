/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HOUR_BRANCHES, getHourBranch, solarToLunar } from "../utils/lunar";
import { Clock, CheckCircle } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { HEXAGRAMS_DB, calculateChangedHexagram } from "../utils/hexagrams";

export default function FengShuiHours() {
  const [now, setNow] = useState(new Date());
  const [selectedHourIndex, setSelectedHourIndex] = useState<number | null>(null);

  // Keep updating local time for live active hour highlighting
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 15000); // update every 15 seconds
    return () => clearInterval(timer);
  }, []);

  const currentHourBranch = getHourBranch(now.getHours(), now.getMinutes());
  const lunar = solarToLunar(now);
  const yBranchIdx = lunar.branchIndex;
  const lMonth = lunar.lunarMonth;
  const lDay = lunar.lunarDay;

  const getHexagramForHour = (hBranchIdx: number) => {
    let upperVal = (yBranchIdx + lMonth + lDay) % 8;
    if (upperVal === 0) upperVal = 8;

    let lowerVal = (yBranchIdx + lMonth + lDay + hBranchIdx) % 8;
    if (lowerVal === 0) lowerVal = 8;

    let movingVal = (yBranchIdx + lMonth + lDay + hBranchIdx) % 6;
    if (movingVal === 0) movingVal = 6;

    const mainDbKey = `${upperVal}_${lowerVal}`;
    const mainHex = HEXAGRAMS_DB[mainDbKey];

    const changed = calculateChangedHexagram(upperVal, lowerVal, movingVal);
    const changedDbKey = `${changed.upper}_${changed.lower}`;
    const changedHex = HEXAGRAMS_DB[changedDbKey];

    return {
      mainHex,
      changedHex,
      movingVal
    };
  };

  const ZODIAC_NAMES: Record<number, string> = {
    1: "Tý (Chuột)",
    2: "Sửu (Trâu)",
    3: "Dần (Hổ)",
    4: "Mão (Mèo)",
    5: "Thìn (Rồng)",
    6: "Tị (Rắn)",
    7: "Ngọ (Ngựa)",
    8: "Mùi (Dê)",
    9: "Thân (Khỉ)",
    10: "Dậu (Gà)",
    11: "Tuất (Chó)",
    12: "Hợi (Heo)"
  };

  const ZODIAC_ELEMENTS: Record<number, string> = {
    1: "Thủy",
    2: "Thổ",
    3: "Mộc",
    4: "Mộc",
    5: "Thổ",
    6: "Hỏa",
    7: "Hỏa",
    8: "Thổ",
    9: "Kim",
    10: "Kim",
    11: "Thổ",
    12: "Thủy"
  };

  const getGridClass = (index: number) => {
    switch (index) {
      case 1: // Tý
        return "row-start-4 col-start-3";
      case 2: // Sửu
        return "row-start-4 col-start-2";
      case 3: // Dần
        return "row-start-4 col-start-1";
      case 4: // Mão
        return "row-start-3 col-start-1";
      case 5: // Thìn
        return "row-start-2 col-start-1";
      case 6: // Tị
        return "row-start-1 col-start-1";
      case 7: // Ngọ
        return "row-start-1 col-start-2";
      case 8: // Mùi
        return "row-start-1 col-start-3";
      case 9: // Thân
        return "row-start-1 col-start-4";
      case 10: // Dậu
        return "row-start-2 col-start-4";
      case 11: // Tuất
        return "row-start-3 col-start-4";
      case 12: // Hợi
        return "row-start-4 col-start-4";
      default:
        return "";
    }
  };

  const displayedHour = HOUR_BRANCHES.find(
    (h) => h.index === (selectedHourIndex !== null ? selectedHourIndex : currentHourBranch.index)
  ) || HOUR_BRANCHES[0];

  return (
    <div className="w-full bg-[#0a0a0a] border border-dark-border rounded-2xl p-4 sm:p-6 shadow-2xl">
      {/* Element Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-dark-border">
        <div className="p-2.5 bg-gold/15 border border-gold/35 text-gold rounded-xl">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight font-serif bg-gradient-to-r from-white via-gold-light to-gold bg-clip-text text-transparent">
            12 Quẻ Dịch Trong Ngày
          </h2>
        </div>
      </div>

      {/* Grid of Hours - Tử Vi Chart layout */}
      <div className="grid grid-cols-4 grid-rows-4 gap-1.5 sm:gap-3">
        {/* Render 12 hour branch cells */}
        {HOUR_BRANCHES.map((hour) => {
          const isActive = currentHourBranch.index === hour.index;
          const isSelected = selectedHourIndex === hour.index;
          const hexInfo = getHexagramForHour(hour.index);

          return (
            <button
              key={hour.index}
              onClick={() => setSelectedHourIndex(hour.index)}
              className={`group relative p-2 sm:p-3 rounded-xl transition-all duration-300 flex flex-col border select-none text-left h-24 sm:h-28 md:h-32 ${getGridClass(
                hour.index
              )} ${
                isActive
                  ? "bg-gradient-to-b from-[#1c1605] to-[#080808] border-gold shadow-[0_0_15px_rgba(212,175,55,0.15)] ring-1 ring-gold/30 z-10"
                  : isSelected
                  ? "bg-[#111] border-gold-light/40 shadow-md z-10"
                  : "bg-[#050505] border-dark-border hover:border-neutral-700 hover:bg-[#0a0a0a]"
              }`}
            >
              {/* Header: Name and Index */}
              <div className="flex justify-between items-start w-full">
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-white font-serif tracking-wide mt-0.5 group-hover:text-gold transition-colors">
                    Giờ {hour.name}
                  </h3>
                  <p className="text-[9px] sm:text-[10px] text-neutral-400 font-mono mt-0.5">
                    {hour.range}
                  </p>
                </div>

                <span className="text-[8px] md:text-[9px] font-mono text-gold-light font-medium bg-gold/10 px-1 md:px-1.5 py-0.5 rounded border border-gold/15">
                  {ZODIAC_ELEMENTS[hour.index]}
                </span>
              </div>

              {/* Hexagram Names */}
              <div className="flex-1 flex flex-col justify-center items-center w-full text-center overflow-hidden">
                <p className="text-[10px] sm:text-xs md:text-[13px] font-medium text-neutral-200 font-sans leading-tight truncate w-full">
                  {hexInfo.mainHex?.name}
                </p>
                <p className="text-[9px] sm:text-[10px] text-neutral-500 font-sans leading-none my-0.5">
                  ↓
                </p>
                <p className="text-[10px] sm:text-xs md:text-[13px] font-semibold text-gold font-sans leading-tight truncate w-full">
                  {hexInfo.changedHex?.name}
                </p>
              </div>

              {/* Glow overlay for active hour */}
              {isActive && (
                <div className="absolute inset-0 rounded-xl border border-gold/25 pointer-events-none shadow-[inset_0_0_12px_rgba(212,175,55,0.08)]" />
              )}
            </button>
          );
        })}

        {/* Center Space - Trung Cung (Interactive display of selected hour) */}
        <div className="col-start-2 col-span-2 row-start-2 row-span-2 bg-[#080808] border border-dark-border rounded-2xl p-3 sm:p-4 flex flex-col justify-between items-center text-center relative overflow-hidden shadow-inner">
          {/* Subtle background graphics */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px] flex items-center justify-center">
            <div className="w-24 h-24 sm:w-36 sm:h-36 rounded-full border border-gold animate-spin-slow opacity-20" />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-between h-full w-full py-0.5">
            <div className="w-full">
              <h4 className="text-base sm:text-lg md:text-xl font-extrabold font-serif text-white tracking-wide mt-2">
                Giờ {displayedHour.name}
              </h4>
              <p className="text-[10px] sm:text-xs text-neutral-400 font-mono mt-1">
                Ngày {now.getDate()}/{now.getMonth() + 1}/{now.getFullYear()} (Dương lịch)
              </p>
            </div>

            {/* Quẻ Dịch info for selected hour in Trung Cung */}
            {(() => {
              const dispHexInfo = getHexagramForHour(displayedHour.index);
              return (
                <div className="w-full my-1.5 p-1.5 sm:p-2 bg-gold/5 border border-gold/15 rounded-xl text-center">
                  <span className="text-[7px] sm:text-[8px] font-mono text-gold uppercase tracking-wider block mb-0.5">
                    Quẻ Dịch Giờ {displayedHour.name}
                  </span>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 text-[9px] sm:text-xs md:text-sm font-bold font-serif text-white">
                    <span className="text-neutral-200">{dispHexInfo.mainHex?.name}</span>
                    <span className="text-gold/60 font-mono hidden sm:inline">➜</span>
                    <span className="text-gold">{dispHexInfo.changedHex?.name}</span>
                  </div>
                  <p className="text-[7px] sm:text-[8px] text-neutral-400 font-mono mt-0.5 italic">
                    (Hào {dispHexInfo.movingVal} Động)
                  </p>
                </div>
              );
            })()}

            <div className="my-1.5 flex flex-col items-center justify-center">
              <div className="text-[10px] sm:text-xs font-mono text-neutral-400 bg-dark-card border border-dark-border px-2.5 py-1 rounded-full shadow-md">
                {displayedHour.range}
              </div>
              {displayedHour.index === currentHourBranch.index && (
                <span className="text-[8px] uppercase tracking-widest font-mono text-emerald-400 mt-1.5 flex items-center gap-1.5 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Đang Hành
                </span>
              )}
            </div>

            {selectedHourIndex !== null && (
              <button
                onClick={() => setSelectedHourIndex(null)}
                className="mt-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded text-[8px] sm:text-[9px] font-mono uppercase bg-dark-card border border-dark-border hover:border-gold/30 text-neutral-400 hover:text-gold transition-all duration-200 cursor-pointer"
              >
                Giờ Hiện Tại
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
