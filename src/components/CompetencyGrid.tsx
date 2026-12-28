import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { competencyMatches } from '../data/matching';

interface CompetencyGridProps {
  onSelectProject: (projectId: string) => void;
}

export const CompetencyGrid: React.FC<CompetencyGridProps> = ({ onSelectProject }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-console-border bg-console-elevated/80 p-4">
      <div className="mb-2.5 flex items-center justify-between">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-genians-teal">
            Genians Fit Matrix
          </span>
          <h2 className="text-sm font-bold text-white">핵심 역량 ↔ 솔루션 매칭</h2>
        </div>
        <span className="text-[11px] text-gray-400">클릭 시 상세 연결</span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-1.5 overflow-y-auto pr-0.5">
        {competencyMatches.map((item) => {
          const isHovered = hoveredId === item.id;
          const isDimmed = hoveredId !== null && !isHovered;

          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectProject(item.relatedProjectId)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              animate={{
                scale: isHovered ? 1.02 : isDimmed ? 0.98 : 1,
                opacity: isDimmed ? 0.6 : 1,
              }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className={`group flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors ${
                isHovered
                  ? 'border-genians-green/70 bg-console-surface shadow-md shadow-genians-green/5'
                  : 'border-console-border bg-console-bg/60'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-genians-green" />
                  <span className="truncate text-xs font-semibold text-white">
                    {item.requirement}
                  </span>
                </div>
                <p className="mt-0.5 truncate pl-5 text-[11px] text-gray-400">{item.evidence}</p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <span className="rounded border border-genians-teal/30 bg-genians-teal/10 px-1.5 py-0.5 font-mono text-[10px] text-genians-teal">
                  {item.geniansSolution.replace('Genian ', '')}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-gray-500 group-hover:text-genians-green" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
