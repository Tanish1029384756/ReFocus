import React, { useState } from 'react';

interface DayPoint {
  key: string;
  label: string;
  shortDate: string;
  minutes: number;
}

interface WeeklyFocusChartProps {
  data: DayPoint[];
  goalMinutes: number;
  height?: number;
}

export function WeeklyFocusChart({ data, goalMinutes, height = 210 }: WeeklyFocusChartProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const maxMinutes = Math.max(goalMinutes, ...data.map((d) => d.minutes), 60);

  return (
    <div className="w-full">
      <div className="relative" style={{ height }}>
        {/* Daily goal reference line */}
        {goalMinutes > 0 && (
          <div
            className="pointer-events-none absolute inset-x-0 flex items-center"
            style={{
              bottom: `${Math.min(92, (goalMinutes / maxMinutes) * 100)}%`,
            }}
          >
            <div className="w-full border-t border-dashed border-blue-400/30" />
            <span className="ml-2 shrink-0 font-mono text-[11px] tabular-nums text-blue-300/70">
              {goalMinutes}m goal
            </span>
          </div>
        )}

        <div className="flex h-full items-end gap-2.5 pt-6 sm:gap-4">
          {data.map((day) => {
            const pct = Math.max(6, Math.round((day.minutes / maxMinutes) * 100));
            const isToday = day.label === 'Today';
            const isHovered = hoveredKey === day.key;
            const metGoal = day.minutes >= goalMinutes;

            return (
              <div
                key={day.key}
                className="group relative flex h-full flex-1 flex-col items-center justify-end"
                onMouseEnter={() => setHoveredKey(day.key)}
                onMouseLeave={() => setHoveredKey(null)}
              >
                {isHovered && (
                  <div className="pointer-events-none absolute -top-2 z-10 whitespace-nowrap rounded-lg border border-white/10 bg-[#060B18] px-2.5 py-1 text-xs shadow-lg">
                    <span className="font-medium text-white">{day.shortDate}</span>
                    <span className="mx-1.5 text-slate-500">·</span>
                    <span className="font-mono tabular-nums text-blue-300">{day.minutes} min</span>
                  </div>
                )}

                <div className="flex w-full flex-1 items-end justify-center">
                  <div
                    className={`w-full max-w-[44px] rounded-t-lg transition-all duration-200 ${
                      isToday
                        ? 'bg-gradient-to-t from-blue-600 to-violet-500 shadow-[0_0_24px_rgba(59,130,246,0.28)]'
                        : metGoal
                          ? 'bg-gradient-to-t from-blue-600/80 to-blue-400/90 group-hover:from-blue-500 group-hover:to-violet-400'
                          : 'bg-slate-700/60 group-hover:bg-blue-500/70'
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2.5 border-t border-white/10 pt-3 sm:gap-4">
        {data.map((day) => {
          const isToday = day.label === 'Today';
          return (
            <div key={day.key} className="flex flex-1 flex-col items-center text-center">
              <span
                className={`text-xs ${
                  isToday ? 'font-semibold text-blue-300' : 'text-slate-400'
                }`}
              >
                {day.label}
              </span>
              <span className="mt-0.5 font-mono text-[11px] tabular-nums text-slate-400">
                {day.minutes}m
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
