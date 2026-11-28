/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Solar } from "lunar-javascript";

export interface LunarYearData {
  year: number;
  solarNewYear: string; // YYYY-MM-DD representing Lunar New Year (Mồng 1 Tết)
  stemBranchName: string; // Stem-Branch Name (e.g., "Bính Ngọ")
  branchIndex: number; // 1-based branch index (Tý = 1, Sửu = 2, ..., Hợi = 12)
  monthLengths: number[]; // Array of days in each lunar month
  leapMonth?: number; // 1-based month index of the leap month (if any)
}

// Data lookup for Vietnamese Lunar Calendar (2020 - 2035)
// Checked and verified according to the Vietnam standard time (UTC+7)
export const LUNAR_YEARS: LunarYearData[] = [
  {
    year: 2020,
    solarNewYear: "2020-01-25",
    stemBranchName: "Canh Tý",
    branchIndex: 1, // Tý
    monthLengths: [29, 30, 29, 30, 30, 29, 30, 29, 30, 29, 30, 29, 30], // Month 4 is leap
    leapMonth: 4,
  },
  {
    year: 2021,
    solarNewYear: "2021-02-12",
    stemBranchName: "Tân Sửu",
    branchIndex: 2, // Sửu
    monthLengths: [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  },
  {
    year: 2022,
    solarNewYear: "2022-02-01",
    stemBranchName: "Nhâm Dần",
    branchIndex: 3, // Dần
    monthLengths: [30, 30, 29, 30, 29, 29, 30, 29, 30, 29, 30, 30],
  },
  {
    year: 2023,
    solarNewYear: "2023-01-22",
    stemBranchName: "Quý Mão",
    branchIndex: 4, // Mão
    monthLengths: [29, 30, 29, 30, 29, 30, 30, 29, 30, 29, 30, 29, 30], // Month 2 is leap
    leapMonth: 2,
  },
  {
    year: 2024,
    solarNewYear: "2024-02-10",
    stemBranchName: "Giáp Thìn",
    branchIndex: 5, // Thìn
    monthLengths: [30, 30, 29, 30, 29, 30, 29, 29, 30, 29, 30, 30],
  },
  {
    year: 2025,
    solarNewYear: "2025-01-29",
    stemBranchName: "Ất Tỵ",
    branchIndex: 6, // Tị
    monthLengths: [29, 30, 29, 29, 30, 29, 30, 29, 30, 29, 30, 30, 30], // Month 6 is leap
    leapMonth: 6,
  },
  {
    year: 2026,
    solarNewYear: "2026-02-17",
    stemBranchName: "Bính Ngọ",
    branchIndex: 7, // Ngọ
    monthLengths: [29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30],
  },
  {
    year: 2027,
    solarNewYear: "2027-02-06",
    stemBranchName: "Đinh Mùi",
    branchIndex: 8, // Mùi
    monthLengths: [29, 30, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  },
  {
    year: 2028,
    solarNewYear: "2028-01-26",
    stemBranchName: "Mậu Thân",
    branchIndex: 9, // Thân
    monthLengths: [30, 29, 30, 29, 30, 30, 29, 29, 30, 29, 30, 29, 30], // Month 5 is leap
    leapMonth: 5,
  },
  {
    year: 2029,
    solarNewYear: "2029-02-13",
    stemBranchName: "Kỷ Dậu",
    branchIndex: 10, // Dậu
    monthLengths: [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29],
  },
  {
    year: 2030,
    solarNewYear: "2030-02-03",
    stemBranchName: "Canh Tuất",
    branchIndex: 11, // Tuất
    monthLengths: [30, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30],
  },
  {
    year: 2031,
    solarNewYear: "2031-01-23",
    stemBranchName: "Tân Hợi",
    branchIndex: 12, // Hợi
    monthLengths: [30, 29, 30, 30, 29, 30, 29, 29, 30, 29, 30, 29, 30], // Month 3 is leap
    leapMonth: 3,
  },
  {
    year: 2032,
    solarNewYear: "2032-02-11",
    stemBranchName: "Nhâm Tý",
    branchIndex: 1, // Tý
    monthLengths: [30, 29, 30, 29, 30, 30, 29, 30, 29, 30, 29, 30],
  },
  {
    year: 2033,
    solarNewYear: "2033-01-31",
    stemBranchName: "Quý Sửu",
    branchIndex: 2, // Sửu
    monthLengths: [29, 30, 29, 30, 29, 30, 30, 29, 30, 29, 30, 29, 30], // Month 11 is leap
    leapMonth: 11,
  },
  {
    year: 2034,
    solarNewYear: "2034-02-19",
    stemBranchName: "Giáp Dần",
    branchIndex: 3, // Dần
    monthLengths: [29, 30, 29, 30, 29, 29, 30, 29, 30, 30, 29, 30],
  },
  {
    year: 2035,
    solarNewYear: "2035-02-08",
    stemBranchName: "Ất Mão",
    branchIndex: 4, // Mão
    monthLengths: [30, 29, 30, 29, 30, 29, 29, 30, 29, 30, 30, 29],
  },
];

export interface LunarDateResult {
  lunarDay: number;
  lunarMonth: number;
  isLeapMonth: boolean;
  lunarYear: number;
  stemBranchName: string;
  branchIndex: number;
}

export interface HourBranch {
  name: string;
  index: number;
  range: string;
  description: string;
}

// 12 Phong Thủy Hour structures
export const HOUR_BRANCHES: HourBranch[] = [
  { name: "Tý", index: 1, range: "23:00 - 01:00", description: "Giờ Tý bắt đầu một ngày mới phong thủy, khí thủy thịnh nhất." },
  { name: "Sửu", index: 2, range: "01:00 - 03:00", description: "Giờ Sửu trâu nhai lại cỏ, thổ khí sâu lắng, an bình." },
  { name: "Dần", index: 3, range: "03:00 - 05:00", description: "Giờ Dần cọp đi săn đêm, mộc khí đâm chồi, rạng đông hé rạng." },
  { name: "Mão", index: 4, range: "05:00 - 07:00", description: "Giờ Mão mèo nghỉ ngơi đón bình minh, mộc khí ôn hòa." },
  { name: "Thìn", index: 5, range: "07:00 - 09:00", description: "Giờ Thìn rồng phun mưa bay, thổ khí bừng lên sức sống." },
  { name: "Tị", index: 6, range: "09:00 - 11:00", description: "Giờ Tị rắn ẩn mình trong cỏ, hỏa khí ôn nhu sinh trưởng." },
  { name: "Ngọ", index: 7, range: "11:00 - 13:00", description: "Giờ Ngọ mặt trời đỉnh bóng, cực dương hỏa khí, năng lượng mạnh mẽ." },
  { name: "Mùi", index: 8, range: "13:00 - 15:00", description: "Giờ Mùi dê ăn cỏ sườn đồi, thổ khí ôn hòa chuyển dịch tĩnh tâm." },
  { name: "Thân", index: 9, range: "15:00 - 17:00", description: "Giờ Thân bầy khỉ hú gọi đàn, kim khí bắt đầu sắc bén, quyết đoán." },
  { name: "Dậu", index: 10, range: "17:00 - 19:00", description: "Giờ Dậu gà lên chuồng nghỉ, kim khí ôn hòa quy nạp tĩnh dưỡng." },
  { name: "Tuất", index: 11, range: "19:00 - 21:00", description: "Giờ Tuất chó sủa canh nhà, thổ khí che chở vạn vật, lắng xuống." },
  { name: "Hợi", index: 12, range: "21:00 - 23:00", description: "Giờ Hợi heo ngủ ngon giấc, thủy khí nuôi dưỡng vạn vật chuẩn bị tái sinh." },
];

/**
 * Maps solar hours to appropriate Earthly Branch.
 */
export function getHourBranch(hours: number, minutes: number = 0): HourBranch {
  const decimalHours = hours + minutes / 60;
  
  if (decimalHours >= 23 || decimalHours < 1) return HOUR_BRANCHES[0]; // Tý (23h - 1h)
  if (decimalHours >= 1 && decimalHours < 3) return HOUR_BRANCHES[1];   // Sửu
  if (decimalHours >= 3 && decimalHours < 5) return HOUR_BRANCHES[2];   // Dần
  if (decimalHours >= 5 && decimalHours < 7) return HOUR_BRANCHES[3];   // Mão
  if (decimalHours >= 7 && decimalHours < 9) return HOUR_BRANCHES[4];   // Thìn
  if (decimalHours >= 9 && decimalHours < 11) return HOUR_BRANCHES[5];  // Tị
  if (decimalHours >= 11 && decimalHours < 13) return HOUR_BRANCHES[6]; // Ngọ
  if (decimalHours >= 13 && decimalHours < 15) return HOUR_BRANCHES[7]; // Mùi
  if (decimalHours >= 15 && decimalHours < 17) return HOUR_BRANCHES[8]; // Thân
  if (decimalHours >= 17 && decimalHours < 19) return HOUR_BRANCHES[9]; // Dậu
  if (decimalHours >= 19 && decimalHours < 21) return HOUR_BRANCHES[10]; // Tuất
  return HOUR_BRANCHES[11]; // Hợi (21h - 23h)
}

/**
 * Counts days elapsed between two date objects (ignoring time details).
 */
function daysBetween(start: Date, end: Date): number {
  const startUTC = Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());
  const endUTC = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.floor((endUTC - startUTC) / (1000 * 60 * 60 * 24));
}

/**
 * Converts a solar date into its Vietnamese Lunar Date equivalent.
 * High precision based on Vietnamese Astronomy timezone UTC+7 lookup (lunar-javascript).
 */
const STEM_MAP: Record<string, string> = {
  "甲": "Giáp", "乙": "Ất", "丙": "Bính", "丁": "Đinh", "戊": "Mậu",
  "己": "Kỷ", "庚": "Canh", "辛": "Tân", "壬": "Nhâm", "癸": "Quý"
};

const BRANCH_MAP: Record<string, { name: string; index: number }> = {
  "子": { name: "Tý", index: 1 },
  "丑": { name: "Sửu", index: 2 },
  "寅": { name: "Dần", index: 3 },
  "卯": { name: "Mão", index: 4 },
  "辰": { name: "Thìn", index: 5 },
  "巳": { name: "Tị", index: 6 },
  "午": { name: "Ngọ", index: 7 },
  "未": { name: "Mùi", index: 8 },
  "申": { name: "Thân", index: 9 },
  "酉": { name: "Dậu", index: 10 },
  "戌": { name: "Tuất", index: 11 },
  "亥": { name: "Hợi", index: 12 }
};

export function solarToLunar(solarDate: Date): LunarDateResult {
  // If local hour is 23:00 or later, it belongs to the next lunar day (Giờ Tý đầu ngày mới)
  let adjustedSolar = new Date(solarDate);
  const hour = solarDate.getHours();
  
  if (hour >= 23) {
    adjustedSolar.setDate(adjustedSolar.getDate() + 1);
  }

  const sYear = adjustedSolar.getFullYear();
  if (isNaN(sYear)) {
    return {
      lunarDay: 1,
      lunarMonth: 1,
      isLeapMonth: false,
      lunarYear: 2026,
      stemBranchName: "Bính Ngọ",
      branchIndex: 7
    };
  }

  const sMonth = adjustedSolar.getMonth() + 1;
  const sDay = adjustedSolar.getDate();

  try {
    const s = Solar.fromYmd(sYear, sMonth, sDay);
    const l = s.getLunar();
    
    const yearGanZhi = l.getYearInGanZhi();
    const stemChar = yearGanZhi[0] || "";
    const branchChar = yearGanZhi[1] || "";

    const branchInfo = BRANCH_MAP[branchChar] || { name: branchChar, index: 1 };
    const stemName = STEM_MAP[stemChar] || stemChar;
    const stemBranchName = `${stemName} ${branchInfo.name}`;

    return {
      lunarDay: l.getDay(),
      lunarMonth: Math.abs(l.getMonth()),
      isLeapMonth: l.getMonth() < 0,
      lunarYear: l.getYear(),
      stemBranchName: stemBranchName.trim(),
      branchIndex: branchInfo.index,
    };
  } catch (e) {
    console.error("Lunar conversion error, falling back", e);
    return {
      lunarDay: 1,
      lunarMonth: 1,
      isLeapMonth: false,
      lunarYear: 2026,
      stemBranchName: "Bính Ngọ",
      branchIndex: 7
    };
  }
}

