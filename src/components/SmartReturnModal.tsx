import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Coffee, Pencil, Play, RefreshCw, ShieldCheck, X } from 'lucide-react';
import { useRefocus } from '../context/RefocusContext';
import { formatAwayDuration, formatClock, formatTimeOfDay } from '../utils/time';

export function SmartReturnModal() {
  const { pendingRecovery, resolveRecovery, dismissRecovery } = useRefocus();
  const [editingNextStep, setEditingNextStep] = useState(false);
  const [nextStepDraft, setNextStepDraft] = useState('');

  useEffect(() => {
    if (pendingRecovery) {
      setNextStepDraft(pendingRecovery.nextStep);
      setEditingNextStep(false);
    }
  }, [pendingRecovery]);

  if (!pendingRecovery) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040812]/80 px-4 py-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="smart-return-heading"
    >
      <div className="animate-refocus-in relative w-full max-w-xl rounded-2xl border border-white/10 bg-[#0B1224] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={dismissRecovery}
          aria-label="Close recovery prompt"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-xs text-blue-300/90">
          <ShieldCheck className="h-4 w-4 text-blue-400" />
          <span>Smart Return</span>
          <span aria-hidden="true">·</span>
          <span>Away for {formatAwayDuration(pendingRecovery.awaySeconds)}</span>
          <span aria-hidden="true">·</span>
          <span>Paused at {formatTimeOfDay(pendingRecovery.interruptedAt)}</span>
        </div>

        <h2
          id="smart-return-heading"
          className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
        >
          Hey, welcome back!
        </h2>
        <p className="mt-2 text-sm text-slate-300">
          You were making progress on:
        </p>

        <div className="mt-5 rounded-xl border border-white/10 bg-[#101A33]/90 p-5">
          <div className="text-lg font-semibold text-white">
            {pendingRecovery.subject} — {pendingRecovery.taskTitle}
          </div>

          <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-sm">
            <div>
              <span className="text-slate-400">Your original goal: </span>
              <span className="text-slate-100">{pendingRecovery.originalGoal}</span>
            </div>

            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <span className="text-slate-400">Your next step: </span>
                  {!editingNextStep ? (
                    <span className="font-medium text-blue-200">{nextStepDraft}</span>
                  ) : null}
                </div>
                {!editingNextStep && (
                  <button
                    type="button"
                    onClick={() => setEditingNextStep(true)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Pencil className="h-3 w-3" />
                    Edit
                  </button>
                )}
              </div>

              {editingNextStep && (
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={nextStepDraft}
                    onChange={(e) => setNextStepDraft(e.target.value)}
                    placeholder="What is your immediate next action?"
                    className="w-full rounded-lg border border-blue-500/40 bg-[#070C1A] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setEditingNextStep(false)}
                    className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg bg-blue-600 px-3 text-xs font-medium text-white hover:bg-blue-500"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Save
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-slate-400">Time remaining</span>
              <span className="font-mono text-xl font-semibold tabular-nums text-white">
                {formatClock(pendingRecovery.remainingSeconds)}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm text-slate-300">
          Your progress is safe. Let&apos;s continue.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => resolveRecovery('resumed', nextStepDraft)}
            className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Play className="h-4 w-4 fill-current" />
            Resume Focus
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => resolveRecovery('break', nextStepDraft)}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Coffee className="h-4 w-4 text-violet-300" />
            Take a Break
          </button>

          <button
            type="button"
            onClick={() => resolveRecovery('changed-task', nextStepDraft)}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-transparent px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <RefreshCw className="h-4 w-4" />
            Change Task
          </button>
        </div>
      </div>
    </div>
  );
}
