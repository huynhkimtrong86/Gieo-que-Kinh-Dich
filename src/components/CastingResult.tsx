/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import {
  calculateChangedHexagram,
  HEXAGRAMS_DB,
  TRIGRAMS,
  getElementColor,
} from "../utils/hexagrams";
import { VDCT_DB } from "../utils/vdct_hexagrams";
import HexagramDrawer from "./HexagramDrawer";
import { Info, Award, Compass, Calculator, Eye, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CastingResultProps {
  mainUpper: number;
  mainLower: number;
  movingLine: number;
  lunarDateStr: string;
  solarDateStr: string;
  hourBranchName: string;
  calculationLogs: string[];
}

export default function CastingResult({
  mainUpper,
  mainLower,
  movingLine,
  lunarDateStr,
  solarDateStr,
  hourBranchName,
  calculationLogs,
}: CastingResultProps) {
  const [activeTab, setActiveTab] = useState<"visual" | "analysis" | "line" | "math">("visual");

  // Calculate Changed (Quẻ Biến)
  const changed = calculateChangedHexagram(mainUpper, mainLower, movingLine);

  // Fetch databases details
  const mainDbKey = `${mainUpper}_${mainLower}`;
  const changedDbKey = `${changed.upper}_${changed.lower}`;

  const mainHex = HEXAGRAMS_DB[mainDbKey] || {
    name: "Không rõ",
    chinese: "?",
    nature: "Chưa xác định",
    summary: "Dữ liệu đang được cập nhật.",
    interpretation: "",
    lineInterpretations: [],
  };

  const changedHex = HEXAGRAMS_DB[changedDbKey] || {
    name: "Không rõ",
    chinese: "?",
    nature: "Chưa xác định",
    summary: "Dữ liệu quẻ biến đang cập nhật.",
    interpretation: "",
    lineInterpretations: [],
  };

  const tabs = [
    { id: "visual", label: "Tượng Quẻ & Hình Ảnh", icon: Eye },
    { id: "analysis", label: "Giải Nghĩa Cát Hung", icon: Compass },
    { id: "line", label: "Lời Hào Động (Hào " + movingLine + ")", icon: Award },
    { id: "math", label: "Cách Tính Mai Hoa", icon: Calculator },
  ] as const;

  return (
    <div className="w-full bg-[#0a0a0a] border border-dark-border rounded-2xl overflow-hidden shadow-2xl">
      {/* Header Info Banner */}
      <div className="p-6 bg-gradient-to-r from-dark-bg via-dark-card to-dark-bg border-b border-dark-border text-center relative">
        <div className="absolute top-4 left-4 flex gap-1.5 items-center bg-gold/10 border border-gold/30 text-gold px-3 py-1 rounded-full text-xs font-mono">
          <span className="h-2 w-2 rounded-full bg-gold animate-pulse shadow-[0_0_8px_#D4AF37]"></span>
          Đã Gieo Quẻ
        </div>
        
        <h2 className="text-3xl font-bold font-serif text-white tracking-wide mt-2">
          {mainHex.name}
        </h2>

      </div>

      {/* Tabs Navigation */}
      <div className="flex bg-[#050505] border-b border-dark-border overflow-x-auto scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3.5 text-xs font-medium tracking-wide transition-all border-b-2 whitespace-nowrap flex-1 justify-center focus:outline-none cursor-pointer ${
                isActive
                  ? "border-gold text-gold bg-gold/5 font-semibold"
                  : "border-transparent text-neutral-400 hover:text-white hover:bg-neutral-800/30"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="p-6">
        <AnimatePresence mode="wait">
          {activeTab === "visual" && (
            <motion.div
              key="visual"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
            >
              {/* Main Hexagram - Quẻ Chủ */}
              <HexagramDrawer
                upperIdx={mainUpper}
                lowerIdx={mainLower}
                movingLine={movingLine}
                title="Quẻ Chủ (Bản Thể)"
                subtitle={mainHex.name}
                chineseName={`(${mainHex.chinese})`}
              />

              {/* Changed Hexagram - Quẻ Biến */}
              <HexagramDrawer
                upperIdx={changed.upper}
                lowerIdx={changed.lower}
                title="Quẻ Biến (Tương Lai)"
                subtitle={changedHex.name}
                chineseName={`(${changedHex.chinese})`}
              />
            </motion.div>
          )}

          {activeTab === "analysis" && (() => {
            const mainVdct = VDCT_DB[mainDbKey];
            const changedVdct = VDCT_DB[changedDbKey];

            return (
              <motion.div
                key="analysis"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6 text-neutral-300"
              >
                {/* Book Source Header Banner */}
                <div className="p-4 rounded-xl bg-gold/5 border border-gold/10 flex items-center gap-3">
                  <div className="p-2.5 bg-gold/15 border border-gold/20 text-gold rounded-lg flex-shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-gold font-mono font-bold">Việt Dịch Chánh Tông</h4>
                    <p className="text-[11px] text-neutral-400 mt-0.5">Trích lục ý tượng sơ giải & ý nghĩa của 64 tượng kép</p>
                  </div>
                </div>

                {/* Quẻ Chủ explanation */}
                {mainVdct && (
                  <div className="p-5 rounded-xl bg-[#0f0f0f] border border-dark-border space-y-4">
                    <div className="flex items-center gap-2 border-b border-neutral-800/60 pb-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_8px_#D4AF37]"></span>
                      <h3 className="text-lg font-bold text-white font-serif tracking-wide">
                        Quẻ Chủ (Bản Thể): {mainVdct.title}
                      </h3>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 block mb-1">Ý nghĩa tượng kép:</span>
                        <p className="text-sm font-medium leading-relaxed text-gold-light">
                          {mainVdct.meaning}
                        </p>
                      </div>
                      <div className="p-3.5 bg-black/40 border border-neutral-800/50 rounded-lg">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 block mb-1">Hình ảnh tượng trưng (Tượng lý):</span>
                        <p className="text-xs italic leading-relaxed text-neutral-300">
                          {mainVdct.image_meaning}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quẻ Biến explanation */}
                {changedVdct && (
                  <div className="p-5 rounded-xl bg-[#0f0f0f] border border-dark-border space-y-4">
                    <div className="flex items-center gap-2 border-b border-neutral-800/60 pb-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_8px_#D4AF37]"></span>
                      <h3 className="text-lg font-bold text-white font-serif tracking-wide">
                        Quẻ Biến (Tương Lai): {changedVdct.title}
                      </h3>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 block mb-1">Ý nghĩa tượng kép:</span>
                        <p className="text-sm font-medium leading-relaxed text-amber-400">
                          {changedVdct.meaning}
                        </p>
                      </div>
                      <div className="p-3.5 bg-black/40 border border-neutral-800/50 rounded-lg">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 block mb-1">Hình ảnh tượng trưng (Tượng lý):</span>
                        <p className="text-xs italic leading-relaxed text-neutral-300">
                          {changedVdct.image_meaning}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })()}

          {activeTab === "line" && (
            <motion.div
              key="line"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-xl bg-gradient-to-br from-[#0c0c0c] to-[#050505] border border-gold/20 shadow-inner">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gold/15 border border-gold/35 text-gold rounded-lg">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-gold font-mono font-semibold">
                      Thông Điệp Hào Động Vương Giả
                    </span>
                    <h3 className="text-xl font-bold font-serif text-white tracking-wide">
                      Hào Động Thứ {movingLine}
                    </h3>
                  </div>
                </div>

                <div className="p-4 bg-[#1a1505] border border-gold/25 rounded-lg mb-4 text-center">
                  <p className="text-gold-light font-serif italic text-base">
                    "{mainHex.lineInterpretations?.[movingLine - 1] || "Lời hào đang được chẩn đoán dựa trên dòng thời gian."}"
                  </p>
                </div>

                <div className="text-sm leading-relaxed text-neutral-300 space-y-3">
                  <p>
                    Trong Kinh Dịch, <strong>Hào Động</strong> chính là mấu chốt, điểm mập mờ dịch chuyển của hoàn cảnh hiện tại sang tương lai. Nó phản ánh hành động hay sự cố cốt lõi có tác động quyết định đến đại cuộc của sự việc.
                  </p>
                  <p className="text-neutral-400">
                     Hào {movingLine} của quẻ {mainHex.name} đang ở trạng thái cực hành. Khi hào này động biến đổi tính chất Âm Dương (từ {movingLine <= 3 ? (TRIGRAMS[mainLower]?.lines?.[movingLine - 1] === 1 ? "Dương ⚊ thành Âm ⚋" : "Âm ⚋ thành Dương ⚊") : (TRIGRAMS[mainUpper]?.lines?.[movingLine - 4] === 1 ? "Dương ⚊ thành Âm ⚋" : "Âm ⚋ thành Dương ⚊")}), nội quái hoặc ngoại quái dịch chuyển tạo thành quẻ mới gieo là <strong>{changedHex.name}</strong>. Hãy chú ý bám sát lời khuyên của Hào động này để tiến thoái cát tường!
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "math" && (
            <motion.div
              key="math"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-4"
            >
              <div className="p-5 rounded-xl bg-dark-panel border border-dark-border text-neutral-300">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator className="w-5 h-5 text-gold" />
                  <h3 className="text-lg font-bold text-white font-serif tracking-wide">
                    Phương Pháp Tính Quẻ Mai Hoa Dịch Số Theo Thời Gian
                  </h3>
                </div>

                <p className="text-sm text-neutral-400 mb-4">
                  Đây là phương pháp lập quẻ chính xác bậc nhất được Đại sư Thiệu Khang Tiết sáng lập thời nhà Tống, dựa trên hệ Số của Địa Chi năm, tháng lịch, ngày lịch âm và Địa Chi giờ.
                </p>

                {/* Log display */}
                <div className="space-y-2 font-mono text-xs text-neutral-300 p-4 bg-black/60 rounded border border-dark-border">
                  {calculationLogs.map((log, logIdx) => (
                    <div key={logIdx} className="flex gap-2 items-start py-1 border-b border-neutral-800/40 last:border-0 font-mono">
                      <span className="text-gold select-none">[{logIdx + 1}]</span>
                      <p>{log}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 text-xs text-neutral-500 italic flex items-center gap-2">
                  <Info className="w-4 h-4 flex-shrink-0 text-gold" />
                  <span>
                    Công thức: Ngoại quái = (Năm + Tháng + Ngày) % 8. Nội quái = (Năm + Tháng + Ngày + Giờ) % 8. Hào động = (Năm + Tháng + Ngày + Giờ) % 6.
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
