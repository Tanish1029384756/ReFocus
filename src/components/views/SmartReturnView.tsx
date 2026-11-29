import React from 'react';
import { Eye, Play, ShieldCheck, Sparkles } from 'lucide-react';
import { useRefocus } from '../../context/RefocusContext';
import { formatAwayDuration, formatClock, formatTimeOfDay } from '../../utils/time';

export function SmartReturnView() {
  const {
    activeTask,
    timer,
    settings,
    updateSettings,
    smartReturnEvents,
    triggerSmartReturnPreview,
    openWorkspaceTab,
  } = useRefocus();

  const resumedCount = smartReturnEvents.filter((e) => e.outcome === 'resumed').length;
  const recoveryRate =
    smartReturnEvents.length > 0
      ? Math.round((resumedCount / smartReturnEvents.length) * 100)
      : 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-white">Smart Return</h1>
          <p className="mt-1 text-sm text-slate-400">
            Detects browser tab switches via the Page Visibility API so you never lose context after a distraction.
          </p>
        </div>

        <button
          type="button"
          onClick={triggerSmartReturnPreview}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500"
        >
          <Sparkles className="h-4 w-4" />
          Simulate Tab Return
        </button>
      </div>

      {/* Live Saved Checkpoint & Honest Scope */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
              <ShieldCheck className="h-4 w-4 text-blue-400" />
              Active Recovery Checkpoint
            </div>
            <span className="text-xs text-slate-400">
              Saved locally in browser storage
            </span>
          </div>

          {activeTask ? (
            <div className="mt-4 space-y-3 rounded-xl border border-white/10 bg-[#060B18] p-5">
              <div className="text-base font-semibold text-white">
                {activeTask.subject} — {activeTask.title}
              </div>
              <div className="text-sm text-slate-300">
                <span className="text-slate-400">Original goal: </span>
                {activeTask.originalGoal}
              </div>
              <div className="text-sm text-blue-200">
                <span className="text-slate-400">Next step: </span>
                {activeTask.nextStep}
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-xs text-slate-400">Preserved timer clock</span>
                <span className="font-mono text-lg font-semibold tabular-nums text-white">
                  {formatClock(timer.remainingSeconds)}
                </span>
              </div>
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-400">Select a task in My Goals to enable checkpointing.</p>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <span>
              Try switching to another browser tab for {settings.smartReturnThresholdSeconds}+ seconds while a focus session is active, then return here.
            </span>
            <button
              type="button"
              onClick={() => openWorkspaceTab('focus')}
              className="inline-flex items-center gap-1 font-medium text-blue-300 hover:text-blue-200"
            >
              <Play className="h-3 w-3 fill-current" />
              Open Focus Room
            </button>
          </div>
        </div>

        {/* Recovery Rules & Privacy Transparency */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1326] p-6 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <Eye className="h-4 w-4 text-violet-400" />
              Tab Visibility Controls
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-200">Minimum away time</span>
                  <span className="font-mono text-xs tabular-nums text-blue-300">
                    {settings.smartReturnThresholdSeconds}s
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-400">
                  Prevents annoying popups during quick accidental tab clicks.
                </p>
                <div className="mt-2.5 flex items-center gap-2">
                  {[3, 10, 30].map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      onClick={() => updateSettings({ smartReturnThresholdSeconds: sec })}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs tabular-nums transition-colors ${
                        settings.smartReturnThresholdSeconds === sec
                          ? 'bg-blue-600 text-white'
                          : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {sec}s
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-3 border-t border-white/10 pt-4">
                <div>
                  <div className="text-sm font-medium text-slate-200">Auto-pause on tab leave</div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    Freezes your exact remaining time when you switch away.
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoPauseOnTabLeave}
                  onChange={(e) => updateSettings({ autoPauseOnTabLeave: e.target.checked })}
                  className="mt-1 h-4 w-4 rounded border-white/20 bg-[#060B18] text-blue-600 focus:ring-blue-500"
                />
              </label>
            </div>
          </div>

          <div className="mt-5 border-t border-white/10 pt-4 text-xs text-slate-400">
            Privacy note: REFOCUS only observes this browser tab&apos;s visibility state via the standard Page Visibility API. It never reads or monitors other tabs or desktop applications.
          </div>
        </div>
      </div>

      {/* Recovery History Table */}
      <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6">
        <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">Recovery Log</h2>
            <p className="text-xs text-slate-400">
              {smartReturnEvents.length} recorded tab returns
              <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-blue-300">{recoveryRate}% resumed directly into focus</span>
            </p>
          </div>
        </div>

        {smartReturnEvents.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-400">
            No tab return events recorded yet. Start a focus session and switch tabs to experience Smart Return.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-xs text-slate-400">
                  <th className="pb-3 font-medium">Returned</th>
                  <th className="pb-3 font-medium">Study Task</th>
                  <th className="pb-3 font-medium">Next Step</th>
                  <th className="pb-3 text-right font-medium">Away</th>
                  <th className="pb-3 text-right font-medium">Remaining</th>
                  <th className="pb-3 text-right font-medium">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {smartReturnEvents.map((ev) => (
                  <tr key={ev.id} className="hover:bg-white/[0.02]">
                    <td className="whitespace-nowrap py-3.5 pr-4 font-mono text-xs tabular-nums text-slate-400">
                      {formatTimeOfDay(ev.returnedAt)}
                    </td>
                    <td className="py-3.5 pr-4 font-medium text-white">
                      {ev.subject} — {ev.taskTitle}
                    </td>
                    <td className="max-w-xs truncate py-3.5 pr-4 text-slate-300">{ev.nextStep}</td>
                    <td className="whitespace-nowrap py-3.5 pl-4 text-right font-mono text-xs tabular-nums text-slate-300">
                      {formatAwayDuration(ev.awaySeconds)}
                    </td>
                    <td className="whitespace-nowrap py-3.5 pl-4 text-right font-mono text-xs tabular-nums text-white">
                      {formatClock(ev.remainingSeconds)}
                    </td>
                    <td className="whitespace-nowrap py-3.5 pl-4 text-right text-xs">
                      <span
                        className={
                          ev.outcome === 'resumed'
                            ? 'text-blue-300'
                            : ev.outcome === 'break'
                              ? 'text-violet-300'
                              : 'text-slate-300'
                        }
                      >
                        {ev.outcome === 'resumed'
                          ? 'Resumed Focus'
                          : ev.outcome === 'break'
                            ? 'Took Break'
                            : 'Changed Task'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
