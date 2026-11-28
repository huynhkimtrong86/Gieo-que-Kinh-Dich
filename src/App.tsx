/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { getHourBranch, solarToLunar } from "./utils/lunar";
import { TRIGRAMS, HEXAGRAMS_DB, calculateChangedHexagram } from "./utils/hexagrams";
import CastingResult from "./components/CastingResult";
import FengShuiHours from "./components/FengShuiHours";
import { 
  Sparkles, 
  Calendar, 
  Clock, 
  History, 
  Compass, 
  RotateCcw,
  BookOpen,
  Info,
  CalendarDays,
  Flame,
  Hash
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SavedCast {
  id: string;
  solarDateStr: string;
  lunarDateStr: string;
  hourBranchName: string;
  mainUpper: number;
  mainLower: number;
  movingLine: number;
  hexagramName: string;
  nature: string;
  timestamp: number;
}

const mod8 = (val: number): number => {
  if (isNaN(val)) return 1;
  const r = val % 8;
  return r <= 0 ? r + 8 : r;
};

const mod6 = (val: number): number => {
  if (isNaN(val)) return 1;
  const r = val % 6;
  return r <= 0 ? r + 6 : r;
};

export default function App() {
  const [solarDate, setSolarDate] = useState<string>("");
  const [solarTime, setSolarTime] = useState<string>("");
  const [numberOne, setNumberOne] = useState<string>("");
  const [numberTwo, setNumberTwo] = useState<string>("");
  const [toast, setToast] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast((current) => current === message ? null : current);
    }, 2500);
  };
  
  // Cast state - starts clean or initialized with current time
  const [activeCast, setActiveCast] = useState<{
    mainUpper: number;
    mainLower: number;
    movingLine: number;
    solarDateStr: string;
    lunarDateStr: string;
    hourBranchName: string;
    calculationLogs: string[];
  } | null>(null);

  const [history, setHistory] = useState<SavedCast[]>([]);

  // Load history on mount & cast current time automatically
  useEffect(() => {
    // Standard inputs default to now
    const now = new Date();
    const pad = (num: number) => String(num).padStart(2, '0');
    setSolarDate(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`);
    setSolarTime(`${pad(now.getHours())}:${pad(now.getMinutes())}`);

    // Load history
    const saved = localStorage.getItem("kinhdich_casts_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }

    // Cast immediately for current time on startup
    performCasting(now);
  }, []);

  // Save history to localStorage
  const saveToHistory = (
    solarDateStr: string,
    lunarDateStr: string,
    hourBranchName: string,
    mainUpper: number,
    mainLower: number,
    movingLine: number,
    hexagramName: string,
    nature: string
  ) => {
    const newCast: SavedCast = {
      id: Math.random().toString(36).substr(2, 9),
      solarDateStr,
      lunarDateStr,
      hourBranchName,
      mainUpper,
      mainLower,
      movingLine,
      hexagramName,
      nature,
      timestamp: Date.now()
    };

    setHistory((prev) => {
      // Avoid duplicate consecutive casts of exact same date/time
      const filtered = prev.filter(item => item.solarDateStr !== solarDateStr);
      const updated = [newCast, ...filtered.slice(0, 19)];
      localStorage.setItem("kinhdich_casts_history", JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem("kinhdich_casts_history");
  };

  const handleLoadSavedCast = (item: SavedCast) => {
    // Generate fresh step logs for this saved cast
    const dummyDate = new Date(item.timestamp);
    const logs = generateCalculationLogs(
      item.solarDateStr,
      item.lunarDateStr,
      item.hourBranchName,
      item.mainUpper,
      item.mainLower,
      item.movingLine
    );

    setActiveCast({
      mainUpper: item.mainUpper,
      mainLower: item.mainLower,
      movingLine: item.movingLine,
      solarDateStr: item.solarDateStr,
      lunarDateStr: item.lunarDateStr,
      hourBranchName: item.hourBranchName,
      calculationLogs: logs
    });
    showToast("Đã tải quẻ lịch sử thành công!");
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // Helper to construct logs for calculations
  const generateCalculationLogs = (
    solarStr: string,
    lunarStr: string,
    hourName: string,
    upper: number,
    lower: number,
    moving: number
  ) => {
    const upName = TRIGRAMS[upper]?.name || "Chưa rõ";
    const upNat = TRIGRAMS[upper]?.nature?.split(' ')[0] || "Chưa rõ";
    const lowName = TRIGRAMS[lower]?.name || "Chưa rõ";
    const lowNat = TRIGRAMS[lower]?.nature?.split(' ')[0] || "Chưa rõ";
    return [
      `Thời điểm gieo quẻ (Dương lịch): ${solarStr}`,
      `Thời điểm quy đổi (Âm lịch): ${lunarStr}`,
      `Chi Giờ gieo: Giờ ${hourName}`,
      `Quy chuẩn Địa Chi Năm, Tháng, Ngày & Giờ thành các số tương thích trong Mai Hoa Dịch Số.`,
      `Tính ngoại quái (Trọng số Thượng): (Số chi năm + Tháng âm + Ngày âm) chia dư cho 8. Nhận kết quả: Thượng quái là ${upName} (${upNat}).`,
      `Tính nội quái (Trọng số Hạ): (Số chi năm + Tháng âm + Ngày âm + Quy số Giờ) chia dư cho 8. Nhận kết quả: Hạ quái là ${lowName} (${lowNat}).`,
      `Tính Hào Động chuyển: (Số chi năm + Tháng âm + Ngày âm + Quy số Giờ) chia dư cho 6. Hào chỉ định số ${moving} lật đổi Bản thể sang Tương lai.`
    ];
  };

  // Core casting calculator
  const performCasting = (targetDate: Date) => {
    // Get Hour branch before adjusting for the next lunar day
    const rawHours = targetDate.getHours();
    const rawMinutes = targetDate.getMinutes();
    const hourBranch = getHourBranch(rawHours, rawMinutes);

    // Compute Vietnamese Lunar Details
    const lunar = solarToLunar(targetDate);

    // If local hours is >= 23, the lunar calculations will have advanced the lunar day by 1.
    // Let's reflect that in the solar display date as well, to make it perfectly transparent.
    const isNextLunarDay = rawHours >= 23;

    // Branches conversion for calculations
    const yBranchIdx = lunar.branchIndex; // Annual Chi number: Tý=1, Sửu=2, Dần=3, ..., Hợi=12
    const lMonth = lunar.lunarMonth;      // 1 to 12
    const lDay = lunar.lunarDay;          // 1 to 30
    const hBranchIdx = hourBranch.index;  // 1 to 12

    // Compute Trigrams (1-based to 8-based)
    // Formula: (Year + Month + Day) % 8
    const upperVal = mod8(yBranchIdx + lMonth + lDay);

    // Formula: (Year + Month + Day + Hour) % 8
    const lowerVal = mod8(yBranchIdx + lMonth + lDay + hBranchIdx);

    // Formula: (Year + Month + Day + Hour) % 6
    const movingVal = mod6(yBranchIdx + lMonth + lDay + hBranchIdx);

    // Construct pretty strings
    const pad = (v: number) => String(v).padStart(2, '0');
    const solarStr = `${pad(targetDate.getDate())}/${pad(targetDate.getMonth() + 1)}/${targetDate.getFullYear()} ${pad(rawHours)}:${pad(rawMinutes)} ${isNextLunarDay ? '(Giờ Tý đầu ngày mới)' : ''}`;
    const lunarStr = `Ngày ${pad(lunar.lunarDay)} Tháng ${pad(lunar.lunarMonth)}${lunar.isLeapMonth ? " (Nhuận)" : ""} năm ${lunar.stemBranchName}`;

    // Create calculation steps
    const logs = [
      `Dương lịch chọn: ${solarStr}`,
      `Âm lịch tính toán: ${lunarStr}`,
      `Chi Năm (${lunar.stemBranchName}): Số Chi = ${yBranchIdx} (${lunar.stemBranchName.split(' ')[1] || ""})`,
      `Tháng Âm lịch = ${lMonth}, Ngày Âm lịch = ${lDay}`,
      `Khung giờ gieo: Giờ ${hourBranch.name} (${hourBranch.range}) -> Số Giờ = ${hBranchIdx}`,
      `--------------------------------------------------`,
      `Ý NGHĨA TÍNH TOÁN QUẺ THƯỢNG (NGOẠI QUÁI):`,
      `Công thức: (Năm + Tháng + Ngày) % 8 = (${yBranchIdx} + ${lMonth} + ${lDay}) % 8 = ${yBranchIdx + lMonth + lDay} % 8`,
      `Kết quả dư: ${upperVal} -> Quẻ tương ứng là [${TRIGRAMS[upperVal]?.name || "Chưa rõ"}] hành ${TRIGRAMS[upperVal]?.element || "Chưa rõ"} (${TRIGRAMS[upperVal]?.nature || "Chưa rõ"})`,
      `--------------------------------------------------`,
      `Ý NGHĨA TÍNH TOÁN QUẺ HẠ (NỘI QUÁI):`,
      `Công thức: (Năm + Tháng + Ngày + Giờ) % 8 = (${yBranchIdx} + ${lMonth} + ${lDay} + ${hBranchIdx}) % 8 = ${yBranchIdx + lMonth + lDay + hBranchIdx} % 8`,
      `Kết quả dư: ${lowerVal} -> Quẻ tương ứng là [${TRIGRAMS[lowerVal]?.name || "Chưa rõ"}] hành ${TRIGRAMS[lowerVal]?.element || "Chưa rõ"} (${TRIGRAMS[lowerVal]?.nature || "Chưa rõ"})`,
      `--------------------------------------------------`,
      `Ý NGHĨA TÍNH TOÁN HÀO ĐỘNG:`,
      `Công thức: (Năm + Tháng + Ngày + Giờ) % 6 = (${yBranchIdx} + ${lMonth} + ${lDay} + ${hBranchIdx}) % 6 = ${yBranchIdx + lMonth + lDay + hBranchIdx} % 6`,
      `Kết quả dư: ${movingVal} -> Động hào thứ ${movingVal} (tính từ dưới lên)`,
      `Quẻ Chủ nhận được: ${HEXAGRAMS_DB[`${upperVal}_${lowerVal}`]?.name || "Chưa chọn"}`
    ];

    // Save active state
    setActiveCast({
      mainUpper: upperVal,
      mainLower: lowerVal,
      movingLine: movingVal,
      solarDateStr: solarStr,
      lunarDateStr: lunarStr,
      hourBranchName: hourBranch.name,
      calculationLogs: logs
    });

    // Save to local history
    const hexDb = HEXAGRAMS_DB[`${upperVal}_${lowerVal}`];
    if (hexDb) {
      saveToHistory(
        solarStr,
        lunarStr,
        hourBranch.name,
        upperVal,
        lowerVal,
        movingVal,
        hexDb.name,
        hexDb.nature
      );
    }
  };

  // Button handlers
  const handleCurrentTimeCast = () => {
    const now = new Date();
    // Update input fields
    const pad = (num: number) => String(num).padStart(2, '0');
    setSolarDate(`${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`);
    setSolarTime(`${pad(now.getHours())}:${pad(now.getMinutes())}`);
    
    performCasting(now);
    showToast("Gieo quẻ thời gian thực thành công!");
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleCustomTimeCast = () => {
    if (!solarDate || !solarTime) return;
    const [year, month, day] = solarDate.split("-").map(Number);
    const [hours, minutes] = solarTime.split(":").map(Number);
    
    const targetDate = new Date(year, month - 1, day, hours, minutes);
    performCasting(targetDate);
    showToast("Gieo quẻ theo giờ chọn thành công!");
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleTwoNumbersCast = () => {
    const num1 = parseInt(numberOne);
    const num2 = parseInt(numberTwo);
    if (isNaN(num1) || isNaN(num2)) {
      showToast("Vui lòng nhập đầy đủ 2 con số hợp lệ!");
      return;
    }

    const upperVal = mod8(num1);
    const lowerVal = mod8(num2);
    const movingVal = mod6(num1 + num2);

    const now = new Date();
    const pad = (v: number) => String(v).padStart(2, '0');
    const solarStr = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())} (Gieo bằng số: ${num1}, ${num2})`;

    const lunar = solarToLunar(now);
    const lunarStr = `Ngày ${pad(lunar.lunarDay)} Tháng ${pad(lunar.lunarMonth)} năm ${lunar.stemBranchName}`;
    const hourBranch = getHourBranch(now.getHours(), now.getMinutes());

    const logs = [
      `Dương lịch thời điểm gieo: ${solarStr}`,
      `Gieo quẻ bằng 2 số bất kỳ do người dùng cung cấp: Số thứ nhất = ${num1}, Số thứ hai = ${num2}`,
      `--------------------------------------------------`,
      `Ý NGHĨA TÍNH TOÁN QUẺ THƯỢNG (NGOẠI QUÁI):`,
      `Công thức: Số thứ nhất % 8 = ${num1} % 8`,
      `Kết quả dư: ${upperVal} -> Quẻ tương ứng là [${TRIGRAMS[upperVal]?.name || "Chưa rõ"}] hành ${TRIGRAMS[upperVal]?.element || "Chưa rõ"} (${TRIGRAMS[upperVal]?.nature || "Chưa rõ"})`,
      `--------------------------------------------------`,
      `Ý NGHĨA TÍNH TOÁN QUẺ HẠ (NỘI QUÁI):`,
      `Công thức: Số thứ hai % 8 = ${num2} % 8`,
      `Kết quả dư: ${lowerVal} -> Quẻ tương ứng là [${TRIGRAMS[lowerVal]?.name || "Chưa rõ"}] hành ${TRIGRAMS[lowerVal]?.element || "Chưa rõ"} (${TRIGRAMS[lowerVal]?.nature || "Chưa rõ"})`,
      `--------------------------------------------------`,
      `Ý NGHĨA TÍNH TOÁN HÀO ĐỘNG:`,
      `Công thức: (Số thứ nhất + Số thứ hai) % 6 = (${num1} + ${num2}) % 6 = ${num1 + num2} % 6`,
      `Kết quả dư: ${movingVal} -> Động hào thứ ${movingVal} (tính từ dưới lên)`,
      `Quẻ Chủ nhận được: ${HEXAGRAMS_DB[`${upperVal}_${lowerVal}`]?.name || "Chưa xác định"}`
    ];

    // Save active state
    setActiveCast({
      mainUpper: upperVal,
      mainLower: lowerVal,
      movingLine: movingVal,
      solarDateStr: solarStr,
      lunarDateStr: lunarStr,
      hourBranchName: hourBranch.name,
      calculationLogs: logs
    });

    showToast("Gieo quẻ bằng 2 số thành công!");
    setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);

    // Save to local history
    const hexDb = HEXAGRAMS_DB[`${upperVal}_${lowerVal}`];
    if (hexDb) {
      saveToHistory(
        solarStr,
        lunarStr,
        hourBranch.name,
        upperVal,
        lowerVal,
        movingVal,
        hexDb.name,
        hexDb.nature
      );
    }
  };

  // Trigger example "2026-06-21 21:40" yields Hỏa Sơn Lữ - Thuần Ly
  const handleLoadRequiredExample = () => {
    setSolarDate("2026-06-21");
    setSolarTime("21:40");
    const testDate = new Date(2026, 5, 21, 21, 40); // Month is 0-indexed, so 5 is June
    performCasting(testDate);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-[#e5e5e5] selection:bg-gold selection:text-black">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed top-6 left-1/2 z-50 bg-black/90 border border-gold/40 text-gold px-5 py-3 rounded-full text-xs font-mono font-medium flex items-center gap-2 shadow-[0_4px_25px_rgba(212,175,55,0.3)] backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-gold animate-spin-slow" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background traditional pattern decoration */}
      <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#1c1808]/20 via-dark-bg to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10 space-y-8">
        {/* Header App Banner */}
        <header className="flex flex-col items-center text-center space-y-4 border-b border-dark-border pb-8">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-mono font-medium tracking-widest uppercase shadow-[0_0_12px_rgba(212,175,55,0.15)]">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
            Nghiên cứu dịch số
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight font-serif bg-gradient-to-b from-white via-gold-light to-gold bg-clip-text text-transparent">
            Chiêm nghiệm Quẻ Dịch
          </h1>
          <p className="text-neutral-300 max-w-none w-full text-[11px] sm:text-xs md:text-sm lg:text-base leading-relaxed text-center font-sans tracking-wide whitespace-nowrap overflow-x-auto scrollbar-none pb-1 mt-2 sm:mt-3">
            Quy ước số Bát Quái gồm <strong className="text-gold">1</strong>: Càn (Trời) | <strong className="text-gold">2</strong>: Đoài (Đầm, Hồ) | <strong className="text-gold">3</strong>: Ly (Lửa) | <strong className="text-gold">4</strong>: Chấn (Sấm) | <strong className="text-gold">5</strong>: Tốn (Gió) | <strong className="text-gold">6</strong>: Khảm (Nước) | <strong className="text-gold">7</strong>: Cấn (Núi) | <strong className="text-gold">8 hoặc 0</strong>: Khôn (Đất)
          </p>
        </header>

        {/* Master Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left panel & inputs - 5 columns */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-dark-panel border border-dark-border rounded-2xl shadow-xl space-y-5">

              {/* Direct Buttons Actions */}
              <div className="grid grid-cols-1 gap-2.5">
                <button
                  type="button"
                  onClick={handleCurrentTimeCast}
                  className="w-full py-3.5 px-4 rounded-xl bg-gold hover:bg-gold-dark text-black font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(212,175,55,0.25)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] active:scale-[0.99] transition-all duration-200 border border-gold"
                >
                  <Clock className="w-4 h-4" />
                  Gieo Quẻ Thời Gian Thực
                </button>

                {activeCast && (
                  <div className="flex flex-col gap-2 p-4 bg-dark-card border border-dark-border rounded-xl text-xs text-neutral-400 mt-1">
                    <div className="flex justify-between items-center border-b border-dark-border/40 pb-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">Dương Lịch:</span>
                      <strong className="text-white font-mono">{activeCast.solarDateStr}</strong>
                    </div>
                    <div className="flex justify-between items-center border-b border-dark-border/40 pb-1.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">Âm Lịch:</span>
                      <strong className="text-gold">{activeCast.lunarDateStr}</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">Giờ Gieo:</span>
                      <strong className="text-gold-light">Giờ {activeCast.hourBranchName}</strong>
                    </div>
                  </div>
                )}
              </div>

              <div className="relative py-2 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-dark-border"></div>
                </div>
                <span className="relative px-3 text-[10px] font-mono text-neutral-500 bg-dark-panel uppercase tracking-widest">
                  Hoặc Thiết Lập Thủ Công
                </span>
              </div>

              {/* Form Timepicker fields */}
              <div className="space-y-4">
                <div className="grid grid-cols-5 gap-3">
                  <div className="col-span-3 space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider font-mono text-neutral-400 block">
                      Nhập ngày dương (Tháng / Ngày / Năm)
                    </label>
                    <div className="relative flex items-center">
                      <input
                        type="date"
                        min="1900-01-01"
                        max="2100-12-31"
                        value={solarDate}
                        onChange={(e) => setSolarDate(e.target.value)}
                        className="w-full bg-dark-card border border-dark-border focus:border-gold hover:border-neutral-700 p-2.5 rounded-lg text-sm text-neutral-200 font-mono focus:outline-none transition-all pl-3 focus:ring-1 focus:ring-gold"
                      />
                    </div>
                  </div>

                  <div className="col-span-2 space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider font-mono text-neutral-400 block">
                      Chọn Giờ Dương:
                    </label>
                    <div className="relative">
                      <input
                        type="time"
                        value={solarTime}
                        onChange={(e) => setSolarTime(e.target.value)}
                        className="w-full bg-dark-card border border-dark-border focus:border-gold hover:border-neutral-700 p-2.5 rounded-lg text-sm text-neutral-200 font-mono focus:outline-none transition-all pl-3 focus:ring-1 focus:ring-gold"
                      />
                    </div>
                  </div>

                  {solarDate && (() => {
                    const [y, m, d] = solarDate.split("-");
                    if (y && m && d) {
                      return (
                        <div className="col-span-5 text-[11px] text-gold-light font-mono flex items-center gap-1.5 bg-gold/5 px-2.5 py-1.5 rounded-lg border border-gold/10">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></span>
                          Hệ thống đang hiểu: Ngày {parseInt(d, 10)} tháng {parseInt(m, 10)} năm {y}
                        </div>
                      );
                    }
                    return null;
                  })()}
                </div>

                <button
                  type="button"
                  onClick={handleCustomTimeCast}
                  className="w-full py-3 px-4 rounded-xl bg-gold hover:bg-gold-dark text-black font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(212,175,55,0.25)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] active:scale-[0.99] transition-all duration-200 border border-gold"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Gieo Quẻ Theo Giờ Chọn
                </button>
              </div>

              <div className="relative py-2 flex items-center justify-center">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-dark-border"></div>
                </div>
                <span className="relative px-3 text-[10px] font-mono text-neutral-500 bg-dark-panel uppercase tracking-widest">
                  Gieo Bằng Con Số Tùy Chọn
                </span>
              </div>

              {/* Two Numbers Input fields */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider font-mono text-neutral-400 block">
                      Số thứ nhất:
                    </label>
                    <input
                      type="number"
                      min="1"
                      placeholder="Ví dụ: 35"
                      value={numberOne}
                      onChange={(e) => setNumberOne(e.target.value)}
                      className="w-full bg-dark-card border border-dark-border focus:border-gold hover:border-neutral-700 p-2.5 rounded-lg text-sm text-neutral-200 font-mono focus:outline-none transition-all pl-3 focus:ring-1 focus:ring-gold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-wider font-mono text-neutral-400 block">
                      Số thứ hai:
                    </label>
                    <input
                      type="number"
                      min="1"
                      placeholder="Ví dụ: 82"
                      value={numberTwo}
                      onChange={(e) => setNumberTwo(e.target.value)}
                      className="w-full bg-dark-card border border-dark-border focus:border-gold hover:border-neutral-700 p-2.5 rounded-lg text-sm text-neutral-200 font-mono focus:outline-none transition-all pl-3 focus:ring-1 focus:ring-gold"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleTwoNumbersCast}
                  className="w-full py-3 px-4 rounded-xl bg-gold hover:bg-gold-dark text-black font-bold tracking-widest uppercase text-xs flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(212,175,55,0.25)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] active:scale-[0.99] transition-all duration-200 border border-gold"
                >
                  <Hash className="w-3.5 h-3.5" />
                  Gieo quẻ bằng 2 số bất kỳ
                </button>
              </div>
            </div>

          </div>

          {/* Right panel Casting results & Hourly lists - 7 columns */}
          <div ref={resultRef} className="lg:col-span-7 space-y-8">
            <AnimatePresence mode="wait">
              {activeCast ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                >
                  <CastingResult
                    mainUpper={activeCast.mainUpper}
                    mainLower={activeCast.mainLower}
                    movingLine={activeCast.movingLine}
                    lunarDateStr={activeCast.lunarDateStr}
                    solarDateStr={activeCast.solarDateStr}
                    hourBranchName={activeCast.hourBranchName}
                    calculationLogs={activeCast.calculationLogs}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-8 border border-dashed border-dark-border rounded-2xl flex flex-col items-center justify-center text-center space-y-4 py-20 bg-dark-panel/40"
                >
                  <div className="w-14 h-14 rounded-full bg-gold/15 border border-gold/35 text-gold flex items-center justify-center animate-pulse">
                    <Compass className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-serif text-white">
                      Khởi Lập Quẻ Dịch
                    </h3>
                    <p className="text-sm text-neutral-400 max-w-sm mt-1 mx-auto leading-relaxed">
                      Hãy bấm Gieo Quẻ Thời Gian Thực hoặc chọn mốc thời gian tùy chỉnh để giải quẻ Dịch khí cát tường của thời thế.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* List 12 hours - Feng Shui hourly block */}
        <FengShuiHours />

        {/* Footer info message */}
        <footer className="text-center text-[10px] text-neutral-600 pt-6 border-t border-dark-border leading-relaxed font-mono">
          <p>Ứng dụng được tạo bởi Kris (2026 - Năm Bính Ngọ)</p>
        </footer>
      </div>
    </div>
  );
}

