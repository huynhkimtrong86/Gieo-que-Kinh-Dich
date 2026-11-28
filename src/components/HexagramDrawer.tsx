/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TRIGRAMS } from "../utils/hexagrams";
import { motion } from "motion/react";

interface HexagramDrawerProps {
  upperIdx: number;
  lowerIdx: number;
  movingLine?: number;
  title: string;
  subtitle?: string;
  chineseName?: string;
}

export default function HexagramDrawer({
  upperIdx,
  lowerIdx,
  movingLine,
  title,
  subtitle,
  chineseName,
}: HexagramDrawerProps) {
  const upperTri = TRIGRAMS[upperIdx];
  const lowerTri = TRIGRAMS[lowerIdx];

  if (!upperTri || !lowerTri) return null;

  // 6 lines array: line 1 (index 0) to line 6 (index 5)
  const lines = [
    ...lowerTri.lines, // lines 1, 2, 3
    ...upperTri.lines, // lines 4, 5, 6
  ];

  return (
    <div className="flex flex-col items-center justify-center p-6 border border-dark-border rounded-xl bg-dark-panel shadow-lg shadow-black/80 min-w-[280px]">
      <div className="text-center mb-5">
        <h4 className="text-gold font-sans font-semibold uppercase tracking-wider text-xs">
          {title}
        </h4>
        {subtitle && (
          <h3 className="text-xl font-bold text-white mt-1 font-serif tracking-tight">
            {subtitle}
          </h3>
        )}
        {chineseName && (
          <div className="text-lg font-serif font-bold text-gold/80 mt-1 select-none">
            {chineseName}
          </div>
        )}
      </div>

      {/* Hexagram Display Core */}
      <div className="relative w-full max-w-[220px] py-6 flex flex-col gap-3 justify-center">
        {/* We render from top-most (line 6) to bottom-most (line 1) */}
        {lines
          .slice()
          .reverse()
          .map((lineVal, reverseIdx) => {
            const actualLineIndex = 6 - reverseIdx; // index 1 to 6
            const isMoving = movingLine === actualLineIndex;

            return (
              <div
                key={actualLineIndex}
                className="relative flex items-center justify-center w-full h-7 mb-0.5 group"
              >
                {/* Line drawing element */}
                <div className="w-full relative flex items-center justify-center">
                  {lineVal === 1 ? (
                    /* HÀO DƯƠNG (Yang Line - Solid) */
                    <motion.div
                      initial={{ scaleX: 0.8, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: (6 - actualLineIndex) * 0.05 }}
                      className={`w-full h-[10px] rounded-sm transition-all duration-300 ${
                        isMoving
                          ? "bg-gradient-to-r from-gold via-white to-gold shadow-[0_0_15px_rgba(212,175,55,0.7)] border border-white"
                          : "bg-gold opacity-80 hover:opacity-100"
                      }`}
                    />
                  ) : (
                    /* HÀO ÂM (Yin Line - Split) */
                    <div className="flex justify-between w-full h-[10px] gap-4">
                      <motion.div
                        initial={{ scaleX: 0.8, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ delay: (6 - actualLineIndex) * 0.05 }}
                        className={`w-[45%] h-full rounded-sm transition-all duration-300 ${
                          isMoving
                            ? "bg-gradient-to-r from-gold via-white to-gold shadow-[0_0_15px_rgba(212,175,55,0.7)] border border-white"
                            : "bg-gold opacity-80 hover:opacity-100"
                        }`}
                      />
                      <motion.div
                        initial={{ scaleX: 0.8, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ delay: (6 - actualLineIndex) * 0.05 }}
                        className={`w-[45%] h-full rounded-sm transition-all duration-300 ${
                          isMoving
                            ? "bg-gradient-to-l from-gold via-white to-gold shadow-[0_0_15px_rgba(212,175,55,0.7)] border border-white"
                            : "bg-gold opacity-80 hover:opacity-100"
                        }`}
                      />
                    </div>
                  )}

                  {/* Pulsing indicator for active moving line */}
                  {isMoving && (
                    <span className="absolute -left-3 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-gold"></span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
      </div>

    </div>
  );
}
