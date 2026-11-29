import React, { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { useRefocus } from '../../context/RefocusContext';

export function SettingsView() {
  const { settings, updateSettings, resetDemoData } = useRefocus();
  const [confirmReset, setConfirmReset] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleUpdate = (patch: Parameters<typeof updateSettings>[0]) => {
    updateSettings(patch);
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 1800);
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-white">Settings</h1>
          <p className="mt-1 text-sm text-slate-400">
            Configure Focus Room timer blocks, daily goals, and Smart Return recovery behavior.
          </p>
        </div>

        {savedBanner && (
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
            <Check className="h-3.5 w-3.5" />
            Saved
          </div>
        )}
      </div>

      {/* Timer Durations */}
      <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6">
        <h2 className="font-display text-base font-semibold text-white">Timer &amp; Daily Goal</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-300">Focus Block (minutes)</label>
            <input
              type="number"
              min={5}
              max={90}
              value={settings.focusMinutes}
              onChange={(e) => handleUpdate({ focusMinutes: Math.max(5, Math.min(90, Number(e.target.value) || 25)) })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060B18] px-3.5 py-2.5 font-mono text-sm tabular-nums text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">Short Break (minutes)</label>
            <input
              type="number"
              min={1}
              max={30}
              value={settings.shortBreakMinutes}
              onChange={(e) => handleUpdate({ shortBreakMinutes: Math.max(1, Math.min(30, Number(e.target.value) || 5)) })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060B18] px-3.5 py-2.5 font-mono text-sm tabular-nums text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">Long Break (minutes)</label>
            <input
              type="number"
              min={5}
              max={45}
              value={settings.longBreakMinutes}
              onChange={(e) => handleUpdate({ longBreakMinutes: Math.max(5, Math.min(45, Number(e.target.value) || 15)) })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060B18] px-3.5 py-2.5 font-mono text-sm tabular-nums text-white focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">Daily Focus Target (minutes)</label>
            <input
              type="number"
              min={15}
              max={600}
              step={15}
              value={settings.dailyGoalMinutes}
              onChange={(e) => handleUpdate({ dailyGoalMinutes: Math.max(15, Math.min(600, Number(e.target.value) || 120)) })}
              className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060B18] px-3.5 py-2.5 font-mono text-sm tabular-nums text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Smart Return & Audio Preferences */}
      <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6">
        <h2 className="font-display text-base font-semibold text-white">Smart Return &amp; Feedback</h2>
        <div className="mt-4 divide-y divide-white/10">
          <div className="flex items-center justify-between gap-4 pb-4">
            <div>
              <div className="text-sm font-medium text-white">Auto-pause timer on tab switch</div>
              <div className="text-xs text-slate-400">
                Preserves exact remaining time while you are away from the browser tab.
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.autoPauseOnTabLeave}
              onChange={(e) => handleUpdate({ autoPauseOnTabLeave: e.target.checked })}
              className="h-4 w-4 rounded border-white/20 bg-[#060B18] text-blue-600 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <div>
              <div className="text-sm font-medium text-white">Session completion chime</div>
              <div className="text-xs text-slate-400">
                Plays a gentle harmonic chime when a focus or break block completes.
              </div>
            </div>
            <input
              type="checkbox"
              checked={settings.soundChimeEnabled}
              onChange={(e) => handleUpdate({ soundChimeEnabled: e.target.checked })}
              className="h-4 w-4 rounded border-white/20 bg-[#060B18] text-blue-600 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col justify-between gap-3 pt-4 sm:flex-row sm:items-center">
            <div>
              <div className="text-sm font-medium text-white">Smart Return trigger delay</div>
              <div className="text-xs text-slate-400">
                Minimum seconds away before showing the recovery prompt.
              </div>
            </div>
            <div className="flex items-center gap-2">
              {[3, 10, 30].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => handleUpdate({ smartReturnThresholdSeconds: sec })}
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
        </div>
      </div>

      {/* Data Reset */}
      <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6">
        <h2 className="font-display text-base font-semibold text-white">Workspace Data</h2>
        <p className="mt-1 text-xs text-slate-400">
          Your goals, active timer, and Smart Return history persist automatically in local browser storage.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restore Default Study Data
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-amber-300">Reset all tasks and logs to defaults?</span>
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
