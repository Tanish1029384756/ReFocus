import React, { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock,
  Coffee,
  Pause,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useRefocus } from '../context/RefocusContext';
import { formatClock } from '../utils/time';
import { WeeklyFocusChart } from './WeeklyFocusChart';

const AMBIENT_STUDY_IMG = '/src/assets/images/ambient_midnight_study_1795952743824.jpg';

export function LandingPage() {
  const {
    openWorkspaceTab,
    timer,
    startTimer,
    pauseTimer,
    activeTask,
    focusMinutesToday,
    completedSessionsToday,
    streakDays,
    settings,
    weeklyChartData,
    triggerSmartReturnPreview,
  } = useRefocus();

  const [imgFailed, setImgFailed] = useState(false);

  const progress = timer.totalSeconds > 0 ? 1 - timer.remainingSeconds / timer.totalSeconds : 0;
  const miniRadius = 56;
  const miniCircumference = 2 * Math.PI * miniRadius;
  const miniOffset = miniCircumference * (1 - Math.max(0, Math.min(1, progress)));

  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#060B18]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 py-4 sm:px-8">
          <a
            href="#top"
            className="font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            REFOCUS
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a
              href="#features"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Features
            </a>
            <a
              href="#smart-return"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Smart Return
            </a>
            <a
              href="#how-it-works"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              How It Works
            </a>
            <button
              type="button"
              onClick={() => openWorkspaceTab('focus')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline hover:underline-offset-4"
            >
              Focus Room
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => openWorkspaceTab('overview')}
              className="whitespace-nowrap shrink-0 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Start Focusing
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 50% at 25% 15%, rgba(37, 99, 235, 0.16), transparent 65%), radial-gradient(ellipse 50% 45% at 80% 35%, rgba(124, 58, 237, 0.14), transparent 65%)',
            }}
          />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-24">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-blue-300">
                Focus Buddy Study Companion
                <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                Built for deep student flow
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.5rem, 4.4vw, 3.75rem)', lineHeight: 1.08 }}
              >
                Your Focus. Your Comeback.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Stop losing momentum. Start building meaningful study habits. Your personal focus companion remembers where you left off.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openWorkspaceTab('focus')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all hover:from-blue-500 hover:to-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Start Focusing
                </button>

                <a
                  href="#features"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  Explore Features
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
                <div>
                  <div className="font-mono text-xl font-semibold tabular-nums text-white sm:text-2xl">
                    Page Visibility
                  </div>
                  <div className="mt-1 text-xs text-slate-400">Real browser tab checkpointing</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-semibold tabular-nums text-white sm:text-2xl">
                    0s Reset
                  </div>
                  <div className="mt-1 text-xs text-slate-400">Timer preserved across refreshes</div>
                </div>
                <div>
                  <div className="font-mono text-xl font-semibold tabular-nums text-white sm:text-2xl">
                    25 / 5 / 15m
                  </div>
                  <div className="mt-1 text-xs text-slate-400">Adaptive deep study intervals</div>
                </div>
              </div>
            </div>

            {/* Live Interactive Product Dashboard & Timer Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/12 bg-[#0B1326]/95 p-5 shadow-2xl sm:p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <div className="text-xs text-slate-400">Live Workspace Preview</div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {activeTask ? `${activeTask.subject} — ${activeTask.title}` : 'Mathematics — Integration Practice'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => openWorkspaceTab('overview')}
                    className="whitespace-nowrap rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
                  >
                    Open Dashboard
                  </button>
                </div>

                {/* Live Timer + Today Stats Row */}
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center">
                  <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#060B18] p-5 sm:col-span-5">
                    <div className="relative flex h-32 w-32 items-center justify-center">
                      <svg className="h-full w-full -rotate-90" viewBox="0 0 128 128" aria-hidden="true">
                        <defs>
                          <linearGradient id="heroMiniGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#3B82F6" />
                            <stop offset="100%" stopColor="#8B5CF6" />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="64"
                          cy="64"
                          r={miniRadius}
                          fill="none"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="6"
                        />
                        <circle
                          cx="64"
                          cy="64"
                          r={miniRadius}
                          fill="none"
                          stroke="url(#heroMiniGrad)"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeDasharray={miniCircumference}
                          strokeDashoffset={miniOffset}
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-mono text-2xl font-semibold tabular-nums text-white">
                          {formatClock(timer.remainingSeconds)}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {timer.isRunning ? 'Focusing' : 'Paused'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={timer.isRunning ? pauseTimer : startTimer}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                      >
                        {timer.isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
                        {timer.isRunning ? 'Pause' : 'Run Live Timer'}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4 sm:col-span-7">
                    <div className="rounded-xl border border-white/10 bg-[#060B18] p-4">
                      <div className="text-xs text-slate-400">Saved Study Context</div>
                      <p className="mt-1.5 text-sm text-slate-200">
                        <span className="text-slate-400">Goal: </span>
                        {activeTask?.originalGoal || 'Complete 15 practice problems.'}
                      </p>
                      <p className="mt-1 text-sm font-medium text-blue-300">
                        <span className="font-normal text-slate-400">Next step: </span>
                        {activeTask?.nextStep || 'Solve question number 8.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl border border-white/10 bg-[#060B18] p-3">
                        <div className="text-[11px] text-slate-400">Today</div>
                        <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                          {focusMinutesToday}m
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-[#060B18] p-3">
                        <div className="text-[11px] text-slate-400">Sessions</div>
                        <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                          {completedSessionsToday}
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-[#060B18] p-3">
                        <div className="text-[11px] text-slate-400">Streak</div>
                        <div className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                          {streakDays}d
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={triggerSmartReturnPreview}
                      className="flex w-full items-center justify-between rounded-xl border border-blue-500/30 bg-blue-600/10 px-4 py-2.5 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-600/20"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Sparkles className="h-3.5 w-3.5 text-blue-300" />
                        Preview Smart Return Recovery
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Smart Return Showcase */}
        <section id="smart-return" className="border-b border-white/10 py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-300">
                <ShieldCheck className="h-4 w-4 text-blue-400" />
                Signature Feature
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                Smart Return remembers your exact place.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Switching browser tabs to check a reference or message shouldn&apos;t derail a 25-minute study session. REFOCUS uses the browser&apos;s Page Visibility API to checkpoint your active task, original goal, next step, and exact remaining time—then welcomes you back calmly when you return.
              </p>

              <div className="mt-6 space-y-3 text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>Preserves timer accuracy across tab switches and page refreshes.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>Ignores quick accidental tab flickers below your configured delay.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>Privacy-first: detects only this tab&apos;s visibility, never external apps.</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={triggerSmartReturnPreview}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500"
                >
                  <Sparkles className="h-4 w-4" />
                  Try Smart Return Now
                </button>
                <button
                  type="button"
                  onClick={() => openWorkspaceTab('smart-return')}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
                >
                  Open Smart Return Hub
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/12 bg-[#0B1326] p-6 sm:p-8">
                <div className="text-xs text-blue-300">
                  Smart Return Recovery Screen
                  <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                  Triggered on tab return
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                  Hey, welcome back!
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">You were making progress on:</p>

                <div className="mt-4 rounded-xl border border-white/10 bg-[#060B18] p-5">
                  <div className="text-lg font-semibold text-white">
                    Mathematics — Integration Practice
                  </div>
                  <div className="mt-3 space-y-2 border-t border-white/10 pt-3 text-sm">
                    <div>
                      <span className="text-slate-400">Your original goal: </span>
                      <span className="text-slate-100">Complete 15 practice problems.</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Your next step: </span>
                      <span className="font-medium text-blue-300">Solve question number 8.</span>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-slate-400">Time remaining</span>
                      <span className="font-mono text-xl font-semibold tabular-nums text-white">
                        18:42
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-300">
                  Your progress is safe. Let&apos;s continue.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={triggerSmartReturnPreview}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Resume Focus
                  </button>
                  <button
                    type="button"
                    onClick={() => openWorkspaceTab('focus')}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-200 hover:bg-white/10"
                  >
                    <Coffee className="h-3.5 w-3.5 text-violet-300" />
                    Take a Break
                  </button>
                  <button
                    type="button"
                    onClick={() => openWorkspaceTab('goals')}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 px-4 py-2.5 text-xs font-medium text-slate-300 hover:bg-white/5"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Change Task
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three-Step How It Works */}
        <section id="how-it-works" className="border-b border-white/10 py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-blue-300">How It Works</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                Three steps from scattered tabs to steady momentum.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6">
                <div className="font-mono text-sm font-medium text-blue-400">01.</div>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  Set Your Study Goal &amp; Next Step
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Capture what you are studying, your overall target, and the exact next action—like &ldquo;Solve question number 8.&rdquo;
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6">
                <div className="font-mono text-sm font-medium text-violet-400">02.</div>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  Enter the Focus Room
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Run 25-minute deep work blocks with circular timer progress, ambient study scenes, and distraction-free Zen mode.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-6">
                <div className="font-mono text-sm font-medium text-blue-400">03.</div>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">
                  Recover with Smart Return
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Whenever you switch back to the tab after an interruption, REFOCUS restores your exact place and timer without guilt.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Productivity Benefits Asymmetric Bento */}
        <section id="features" className="border-b border-white/10 py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-blue-300">Productivity Benefits</p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                  Designed to protect student attention.
                </h2>
              </div>

              <button
                type="button"
                onClick={() => openWorkspaceTab('overview')}
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Explore Workspace
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Feature 1: Focus Room Atmosphere (7 cols) */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B1326] lg:col-span-7">
                {!imgFailed && (
                  <img
                    src={AMBIENT_STUDY_IMG}
                    alt="Minimalist night study workspace with desk lamp and rain window"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-72 w-full object-cover sm:h-80"
                  />
                )}
                <div
                  className={`${
                    imgFailed
                      ? 'p-8 bg-gradient-to-br from-[#0D1630] to-[#080F21]'
                      : 'bg-gradient-to-t from-[#060B18] via-[#060B18]/85 to-transparent p-6 sm:p-8'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                    <Clock className="h-4 w-4" />
                    Focus Room Workspace
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    Calm environments built for sustained study.
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                    Pair 25/5/15 Pomodoro intervals with curated ambient backdrops, gentle Web Audio rain or brown noise, and one-click distraction-free mode.
                  </p>
                </div>
              </div>

              {/* Feature 2: Weekly Habit Analytics (5 cols) */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1326] p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-violet-300">
                    <BarChart3 className="h-4 w-4" />
                    Consistency Analytics
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    Watch your study habit compound.
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Every completed session and Smart Return recovery updates your daily goal progress and 7-day study chart.
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-white/10 bg-[#060B18] p-4">
                  <WeeklyFocusChart data={weeklyChartData} goalMinutes={settings.dailyGoalMinutes} height={140} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#050914] py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <div className="font-display text-lg font-bold tracking-tight text-white">REFOCUS</div>
            <p className="mt-1 text-xs text-slate-400">
              Your Focus. Your Comeback. · Built for the Focus Buddy Hackathon Theme
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#smart-return" className="hover:text-white">Smart Return</a>
            <a href="#how-it-works" className="hover:text-white">How It Works</a>
            <button
              type="button"
              onClick={() => openWorkspaceTab('overview')}
              className="font-medium text-blue-300 hover:text-blue-200"
            >
              Launch Dashboard
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
