import React, { useMemo, useState } from 'react';
import { useRefocus } from '../../context/RefocusContext';
import { formatTimeOfDay } from '../../utils/time';
import { WeeklyFocusChart } from '../WeeklyFocusChart';

export function AnalyticsView() {
  const { sessions, smartReturnEvents, weeklyChartData, settings, streakDays } = useRefocus();
  const [subjectFilter, setSubjectFilter] = useState<string>('all');

  const totalWeeklyMinutes = useMemo(
    () => weeklyChartData.reduce((acc, d) => acc + d.minutes, 0),
    [weeklyChartData]
  );

  const avgDailyMinutes = Math.round(totalWeeklyMinutes / 7);

  const subjectBreakdown = useMemo(() => {
    const map = new Map<string, number>();
    sessions.forEach((s) => {
      if (s.mode !== 'focus') return;
      map.set(s.subject, (map.get(s.subject) || 0) + s.durationMinutes);
    });
    const entries = Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((acc, [, m]) => acc + m, 0) || 1;
    return entries.map(([subject, minutes]) => ({
      subject,
      minutes,
      pct: Math.round((minutes / total) * 100),
    }));
  }, [sessions]);

  const subjects = useMemo(() => ['all', ...subjectBreakdown.map((s) => s.subject)], [subjectBreakdown]);

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => subjectFilter === 'all' || s.subject === subjectFilter);
  }, [sessions, subjectFilter]);

  const resumedRecoveries = smartReturnEvents.filter((e) => e.outcome === 'resumed').length;
  const recoveryPct =
    smartReturnEvents.length > 0
      ? Math.round((resumedRecoveries / smartReturnEvents.length) * 100)
      : 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-white">Analytics</h1>
        <p className="mt-1 text-sm text-slate-400">
          Track study consistency, subject allocation, and distraction recovery momentum.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-[#0B1326] p-5">
          <div className="text-xs text-slate-400">7-Day Focus Total</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-white">
            {totalWeeklyMinutes}m
          </div>
          <div className="mt-1 text-xs text-slate-400 tabular-nums">
            {(totalWeeklyMinutes / 60).toFixed(1)} hours studied
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0B1326] p-5">
          <div className="text-xs text-slate-400">Daily Average</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-white">
            {avgDailyMinutes}m
          </div>
          <div className="mt-1 text-xs text-slate-400 tabular-nums">
            Goal {settings.dailyGoalMinutes}m / day
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0B1326] p-5">
          <div className="text-xs text-slate-400">Smart Return Recovery</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-blue-300">
            {recoveryPct}%
          </div>
          <div className="mt-1 text-xs text-slate-400 tabular-nums">
            {resumedRecoveries} of {smartReturnEvents.length} interruptions resumed
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0B1326] p-5">
          <div className="text-xs text-slate-400">Active Study Streak</div>
          <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-white">
            {streakDays} days
          </div>
          <div className="mt-1 text-xs text-slate-400">
            {sessions.length} total sessions logged
          </div>
        </div>
      </div>

      {/* Weekly Chart + Subject Distribution */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6 xl:col-span-7">
          <h2 className="font-display text-lg font-semibold text-white">Weekly Study Trend</h2>
          <p className="mb-5 text-xs text-slate-400">Daily focus minutes compared against your daily target</p>
          <WeeklyFocusChart data={weeklyChartData} goalMinutes={settings.dailyGoalMinutes} height={230} />
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6 xl:col-span-5">
          <h2 className="font-display text-lg font-semibold text-white">Subject Allocation</h2>
          <p className="mb-5 text-xs text-slate-400">Distribution of completed focus time across courses</p>

          {subjectBreakdown.length === 0 ? (
            <p className="text-sm text-slate-400">Complete a focus session to see subject analytics.</p>
          ) : (
            <div className="space-y-4">
              {subjectBreakdown.map((item, idx) => (
                <div key={item.subject}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-white">{item.subject}</span>
                    <span className="font-mono text-xs tabular-nums text-slate-300">
                      {item.minutes}m · {item.pct}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        idx % 2 === 0
                          ? 'bg-gradient-to-r from-blue-600 to-blue-400'
                          : 'bg-gradient-to-r from-violet-600 to-violet-400'
                      }`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Session History Table */}
      <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6">
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">Session History</h2>
            <p className="text-xs text-slate-400">Chronological log of completed deep focus blocks</p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#060B18] p-1">
            {subjects.map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => setSubjectFilter(subj)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                  subjectFilter === subj
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-xs text-slate-400">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Time</th>
                <th className="pb-3 font-medium">Subject</th>
                <th className="pb-3 font-medium">Task</th>
                <th className="pb-3 text-right font-medium">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredSessions.map((s) => (
                <tr key={s.id} className="hover:bg-white/[0.02]">
                  <td className="whitespace-nowrap py-3 pr-4 font-mono text-xs tabular-nums text-slate-400">
                    {s.dayKey}
                  </td>
                  <td className="whitespace-nowrap py-3 pr-4 font-mono text-xs tabular-nums text-slate-400">
                    {formatTimeOfDay(s.completedAt)}
                  </td>
                  <td className="whitespace-nowrap py-3 pr-4 text-blue-300">{s.subject}</td>
                  <td className="py-3 pr-4 font-medium text-white">{s.taskTitle}</td>
                  <td className="whitespace-nowrap py-3 pl-4 text-right font-mono text-xs tabular-nums text-white">
                    {s.durationMinutes} min
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
