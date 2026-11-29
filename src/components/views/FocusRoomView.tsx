import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useRefocus } from '../../context/RefocusContext';
import { AmbientSound, AmbientTheme, TimerMode } from '../../types/refocus';
import { formatClock } from '../../utils/time';

const AMBIENT_STUDY_IMG = '/src/assets/images/ambient_midnight_study_1795952743824.jpg';

const AMBIENT_THEMES: { id: AmbientTheme; label: string }[] = [
  { id: 'midnight-study', label: 'Midnight Study' },
  { id: 'deep-navy', label: 'Deep Navy' },
  { id: 'indigo-aurora', label: 'Indigo Aurora' },
  { id: 'minimal-slate', label: 'Minimal Slate' },
];

const AMBIENT_SOUNDS: { id: AmbientSound; label: string }[] = [
  { id: 'silent', label: 'Silent' },
  { id: 'rain', label: 'Soft Rain' },
  { id: 'brown-noise', label: 'Brown Noise' },
  { id: 'deep-pad', label: 'Deep Pad' },
];

export function FocusRoomView() {
  const {
    tasks,
    activeTask,
    setActiveTaskId,
    updateTask,
    timer,
    startTimer,
    pauseTimer,
    resetTimer,
    setTimerMode,
    completeSessionNow,
    justCompletedMode,
    dismissCelebration,
    settings,
    updateSettings,
    triggerSmartReturnPreview,
    openWorkspaceTab,
  } = useRefocus();

  const [zenMode, setZenMode] = useState(false);
  const [editingStep, setEditingStep] = useState(false);
  const [stepDraft, setStepDraft] = useState(activeTask?.nextStep || '');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setStepDraft(activeTask?.nextStep || '');
  }, [activeTask?.id, activeTask?.nextStep]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && zenMode) {
        setZenMode(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zenMode]);

  const progress = timer.totalSeconds > 0 ? 1 - timer.remainingSeconds / timer.totalSeconds : 0;
  const radius = 128;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - Math.max(0, Math.min(1, progress)));

  const modeLabel =
    timer.mode === 'focus'
      ? 'Deep Focus'
      : timer.mode === 'shortBreak'
        ? 'Short Break'
        : 'Long Break';

  const saveNextStep = () => {
    if (activeTask && stepDraft.trim()) {
      updateTask(activeTask.id, { nextStep: stepDraft.trim() });
    }
    setEditingStep(false);
  };

  const renderAmbientBackdrop = () => {
    if (settings.ambientTheme === 'midnight-study' && !imgFailed) {
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <img
            src={AMBIENT_STUDY_IMG}
            alt="Quiet midnight study desk with rain outside the window"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060B18]/80 via-[#060B18]/75 to-[#060B18]/95" />
        </div>
      );
    }

    if (settings.ambientTheme === 'indigo-aurora') {
      return (
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            background:
              'radial-gradient(circle at 20% 20%, rgba(59, 130, 246, 0.22), transparent 55%), radial-gradient(circle at 80% 75%, rgba(139, 92, 246, 0.22), transparent 55%), #070D1F',
          }}
        />
      );
    }

    if (settings.ambientTheme === 'minimal-slate') {
      return <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[#090E1A]" />;
    }

    return (
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(37, 99, 235, 0.16), transparent 60%), #060B18',
        }}
      />
    );
  };

  const containerClass = zenMode
    ? 'fixed inset-0 z-40 flex flex-col justify-between bg-[#060B18] p-6 sm:p-10'
    : 'relative overflow-hidden rounded-2xl border border-white/10 bg-[#080F22] p-5 sm:p-8';

  return (
    <div className={zenMode ? '' : 'space-y-6'}>
      {!zenMode && (
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight text-white">Focus Room</h1>
            <p className="mt-1 text-sm text-slate-400">
              Distraction-free study workspace with Smart Return tab checkpointing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={triggerSmartReturnPreview}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
              Test Smart Return
            </button>

            <button
              type="button"
              onClick={() => setZenMode(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              Distraction-Free Mode
            </button>
          </div>
        </div>
      )}

      <div className={containerClass}>
        {renderAmbientBackdrop()}

        {/* Top Controls inside Focus Stage */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          {/* Timer Mode Segmented Selector */}
          <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#060B18]/80 p-1 backdrop-blur-sm">
            {(
              [
                { id: 'focus', label: `Focus · ${settings.focusMinutes}m` },
                { id: 'shortBreak', label: `Short Break · ${settings.shortBreakMinutes}m` },
                { id: 'longBreak', label: `Long Break · ${settings.longBreakMinutes}m` },
              ] as { id: TimerMode; label: string }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setTimerMode(m.id)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  timer.mode === m.id
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {zenMode && (
              <button
                type="button"
                onClick={() => setZenMode(false)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-[#060B18]/80 px-3.5 py-2 text-xs font-medium text-slate-200 backdrop-blur-sm hover:bg-white/10"
              >
                <Minimize2 className="h-3.5 w-3.5" />
                Exit Zen Mode
              </button>
            )}
          </div>
        </div>

        {/* Center Timer & Current Task */}
        <div className="relative z-10 mx-auto my-6 flex max-w-2xl flex-col items-center text-center sm:my-8">
          {/* Circular SVG Timer Progress */}
          <div className="relative flex h-[290px] w-[290px] items-center justify-center sm:h-[310px] sm:w-[310px]">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 290 290" aria-hidden="true">
              <defs>
                <linearGradient id="refocusRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
              <circle
                cx="145"
                cy="145"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="8"
              />
              <circle
                cx="145"
                cy="145"
                r={radius}
                fill="none"
                stroke="url(#refocusRingGrad)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-[stroke-dashoffset] duration-300 ease-out"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs font-medium tracking-wide text-blue-300">{modeLabel}</span>
              <div className="mt-1 font-mono text-5xl font-semibold tracking-tight tabular-nums text-white sm:text-6xl">
                {formatClock(timer.remainingSeconds)}
              </div>
              <span className="mt-2 text-xs text-slate-400">
                {timer.isRunning
                  ? 'Smart Return active on tab switch'
                  : timer.remainingSeconds < timer.totalSeconds
                    ? 'Paused · Progress preserved'
                    : 'Ready to begin'}
              </span>
            </div>
          </div>

          {/* Primary Timer Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {!timer.isRunning ? (
              <button
                type="button"
                onClick={startTimer}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition-all hover:from-blue-500 hover:to-violet-500"
              >
                <Play className="h-4 w-4 fill-current" />
                {timer.remainingSeconds < timer.totalSeconds && timer.remainingSeconds > 0
                  ? 'Resume Focus'
                  : 'Start Focus'}
              </button>
            ) : (
              <button
                type="button"
                onClick={pauseTimer}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                <Pause className="h-4 w-4" />
                Pause
              </button>
            )}

            <button
              type="button"
              onClick={() => resetTimer()}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-[#060B18]/70 px-4 py-3 text-sm font-medium text-slate-300 backdrop-blur-sm transition-colors hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>

            {timer.mode === 'focus' && timer.remainingSeconds < timer.totalSeconds && (
              <button
                type="button"
                onClick={completeSessionNow}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
              >
                <CheckCircle2 className="h-4 w-4" />
                Complete Session
              </button>
            )}
          </div>

          {/* Current Task Display & Inline Next-Step Editor */}
          <div className="mt-7 w-full rounded-2xl border border-white/10 bg-[#060B18]/80 p-5 text-left backdrop-blur-md">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="text-xs text-slate-400">
                Current Focus Task
                {activeTask && (
                  <>
                    <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-slate-300">
                      {activeTask.completedSessions}/{activeTask.targetSessions} sessions
                    </span>
                  </>
                )}
              </div>

              {tasks.length > 0 && (
                <select
                  aria-label="Switch active study task"
                  value={activeTask?.id || ''}
                  onChange={(e) => setActiveTaskId(e.target.value)}
                  className="rounded-lg border border-white/10 bg-[#0B1326] px-2.5 py-1.5 text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
                >
                  {tasks
                    .filter((t) => !t.completed)
                    .map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.subject} — {t.title}
                      </option>
                    ))}
                </select>
              )}
            </div>

            {activeTask ? (
              <div className="mt-2.5 space-y-2">
                <div className="text-base font-semibold text-white sm:text-lg">
                  {activeTask.subject} — {activeTask.title}
                </div>
                <div className="text-sm text-slate-300">
                  <span className="text-slate-400">Original goal: </span>
                  {activeTask.originalGoal}
                </div>

                <div className="flex items-start justify-between gap-3 pt-1">
                  {!editingStep ? (
                    <>
                      <div className="text-sm text-blue-200">
                        <span className="text-slate-400">Next step: </span>
                        {activeTask.nextStep}
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingStep(true)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-400 hover:bg-white/5 hover:text-white"
                      >
                        <Pencil className="h-3 w-3" />
                        Update
                      </button>
                    </>
                  ) : (
                    <div className="flex w-full items-center gap-2">
                      <input
                        type="text"
                        value={stepDraft}
                        onChange={(e) => setStepDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveNextStep();
                        }}
                        className="w-full rounded-lg border border-blue-500/40 bg-[#0B1326] px-3 py-1.5 text-sm text-white focus:outline-none"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={saveNextStep}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-500"
                      >
                        <Check className="h-3.5 w-3.5" />
                        Save
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="mt-2 flex items-center justify-between">
                <p className="text-sm text-slate-400">No active task selected.</p>
                <button
                  type="button"
                  onClick={() => openWorkspaceTab('goals')}
                  className="text-xs font-medium text-blue-300 hover:text-blue-200"
                >
                  Choose a Goal
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Ambient Background & Soundscape Selectors */}
        <div className="relative z-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs text-slate-400">Scene:</span>
            {AMBIENT_THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => updateSettings({ ambientTheme: theme.id })}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  settings.ambientTheme === theme.id
                    ? 'bg-white/15 text-white'
                    : 'bg-white/[0.04] text-slate-400 hover:bg-white/10 hover:text-slate-200'
                }`}
              >
                {theme.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1 text-xs text-slate-400">
              {settings.ambientSound === 'silent' ? (
                <VolumeX className="h-3.5 w-3.5" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-blue-400" />
              )}
              Sound:
            </span>
            {AMBIENT_SOUNDS.map((sound) => (
              <button
                key={sound.id}
                type="button"
                onClick={() => updateSettings({ ambientSound: sound.id })}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  settings.ambientSound === sound.id
                    ? 'bg-blue-600/25 text-blue-200 border border-blue-500/30'
                    : 'bg-white/[0.04] text-slate-400 hover:bg-white/10 hover:text-slate-200'
                }`}
              >
                {sound.label}
              </button>
            ))}
          </div>
        </div>

        {/* Session Completion Celebration Overlay */}
        {justCompletedMode && (
          <div
            className="animate-refocus-in absolute inset-0 z-30 flex items-center justify-center rounded-2xl bg-[#040812]/88 p-6 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <div className="max-w-md text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 border border-blue-400/30">
                <CheckCircle2 className="h-7 w-7 text-blue-300" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-white">
                {justCompletedMode === 'focus' ? 'Focus session complete!' : 'Break finished!'}
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                {justCompletedMode === 'focus' && activeTask
                  ? `Great work on ${activeTask.subject} — ${activeTask.title}. Your minutes and streak have been recorded.`
                  : 'Ready to step back into your study flow?'}
              </p>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                {justCompletedMode === 'focus' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        dismissCelebration();
                        setTimerMode('shortBreak');
                        startTimer();
                      }}
                      className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500"
                    >
                      Start {settings.shortBreakMinutes}m Break
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        dismissCelebration();
                        setTimerMode('focus');
                      }}
                      className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/10"
                    >
                      Next Focus Block
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      dismissCelebration();
                      setTimerMode('focus');
                      startTimer();
                    }}
                    className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500"
                  >
                    Start Next Focus Block
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
