import React from 'react';
import { ArrowRight, CheckCircle2, Circle, Clock, Flame, Play, ShieldCheck, Target } from 'lucide-react';
import { useRefocus } from '../../context/RefocusContext';
import { formatClock, formatRelativeTime, getGreeting } from '../../utils/time';
import { WeeklyFocusChart } from '../WeeklyFocusChart';

export function OverviewView() {
  const {
    tasks,
    activeTask,
    setActiveTaskId,
    toggleTaskCompleted,
    openWorkspaceTab,
    timer,
    startTimer,
    focusMinutesToday,
    completedSessionsToday,
    tasksCompletedCount,
    streakDays,
    settings,
    weeklyChartData,
    activities,
  } = useRefocus();

  const greeting = getGreeting();
  const goalProgressPct = Math.min(100, Math.round((focusMinutesToday / Math.max(1, settings.dailyGoalMinutes)) * 100));
  const upcomingTasks = tasks.filter((t) => !t.completed).slice(0, 4);

  const handleFocusTask = (taskId: string) => {
    setActiveTaskId(taskId);
    openWorkspaceTab('focus');
  };

  return (
    <div className="space-y-6">
      {/* Header & Today's Study Goal */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium text-blue-300/90">
            Daily Workspace
            <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
            {new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date())}
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {greeting}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => openWorkspaceTab('focus')}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Play className="h-4 w-4 fill-current" />
            {timer.isRunning ? 'Return to Focus Room' : 'Enter Focus Room'}
          </button>
        </div>
      </div>

      {/* Today's Study Goal Panel */}
      <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Target className="h-4 w-4 text-blue-400" />
              <span>Today&apos;s Study Goal</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-300">
                {focusMinutesToday} / {settings.dailyGoalMinutes} min ({goalProgressPct}%)
              </span>
            </div>

            {activeTask ? (
              <div className="mt-2.5">
                <h2 className="truncate text-lg font-semibold text-white">
                  {activeTask.subject} — {activeTask.title}
                </h2>
                <p className="mt-1 text-sm text-slate-300">
                  <span className="text-slate-400">Goal: </span>
                  {activeTask.originalGoal}
                  <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                  <span className="text-blue-300">Next: {activeTask.nextStep}</span>
                </p>
              </div>
            ) : (
              <p className="mt-2 text-sm text-slate-300">
                No active study goal selected. Create one in My Goals to start tracking.
              </p>
            )}

            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-800/90">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-300"
                style={{ width: `${goalProgressPct}%` }}
              />
            </div>
          </div>

          {activeTask && (
            <div className="flex shrink-0 items-center gap-4 border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <div>
                <div className="text-xs text-slate-400">Active Timer</div>
                <div className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-white">
                  {formatClock(timer.remainingSeconds)}
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!timer.isRunning) startTimer();
                  openWorkspaceTab('focus');
                }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                {timer.isRunning ? 'Open Timer' : 'Resume'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4 Key Metrics Grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-[#0B1326] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Focus Minutes</span>
            <Clock className="h-4 w-4 text-blue-400" />
          </div>
          <div className="mt-3 font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
            {focusMinutesToday}m
          </div>
          <div className="mt-1 text-xs text-slate-400 tabular-nums">
            Target {settings.dailyGoalMinutes}m today
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0B1326] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Completed Sessions</span>
            <Play className="h-4 w-4 text-violet-400" />
          </div>
          <div className="mt-3 font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
            {completedSessionsToday}
          </div>
          <div className="mt-1 text-xs text-slate-400 tabular-nums">
            {settings.focusMinutes}m standard block
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0B1326] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Tasks Completed</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-3 font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
            {tasksCompletedCount}
            <span className="text-base font-normal text-slate-500"> / {tasks.length}</span>
          </div>
          <div className="mt-1 text-xs text-slate-400">
            {tasks.length - tasksCompletedCount} remaining
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0B1326] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Current Streak</span>
            <Flame className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-3 font-mono text-2xl font-semibold tabular-nums text-white sm:text-3xl">
            {streakDays}d
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Consistent daily habit
          </div>
        </div>
      </div>

      {/* Main Content Split: Weekly Chart + Upcoming Tasks & Recent Activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-5 sm:p-6 xl:col-span-7">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">Weekly Focus</h2>
              <p className="text-xs text-slate-400">Minutes of completed deep study over the last 7 days</p>
            </div>
            <button
              type="button"
              onClick={() => openWorkspaceTab('analytics')}
              className="whitespace-nowrap text-xs font-medium text-blue-300 transition-colors hover:text-blue-200"
            >
              View Analytics
            </button>
          </div>
          <WeeklyFocusChart data={weeklyChartData} goalMinutes={settings.dailyGoalMinutes} />
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-5 sm:p-6 xl:col-span-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-white">Upcoming Tasks</h2>
              <p className="text-xs text-slate-400">Select any goal to jump straight into Focus Room</p>
            </div>
            <button
              type="button"
              onClick={() => openWorkspaceTab('goals')}
              className="whitespace-nowrap text-xs font-medium text-blue-300 transition-colors hover:text-blue-200"
            >
              Manage Goals
            </button>
          </div>

          {upcomingTasks.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 p-6 text-center">
              <p className="text-sm text-slate-300">All study tasks are completed.</p>
              <button
                type="button"
                onClick={() => openWorkspaceTab('goals')}
                className="mt-3 rounded-lg bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
              >
                Add New Goal
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {upcomingTasks.map((task) => {
                const isSelected = activeTask?.id === task.id;
                return (
                  <div
                    key={task.id}
                    className="flex items-start justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <button
                        type="button"
                        onClick={() => toggleTaskCompleted(task.id)}
                        aria-label={`Mark ${task.title} complete`}
                        className="mt-0.5 shrink-0 text-slate-400 transition-colors hover:text-emerald-400"
                      >
                        <Circle className="h-4 w-4" />
                      </button>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-white">
                          {task.subject} — {task.title}
                        </div>
                        <div className="mt-0.5 truncate text-xs text-slate-400">
                          Next: {task.nextStep}
                          <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {task.completedSessions}/{task.targetSessions} sessions
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleFocusTask(task.id)}
                      className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        isSelected
                          ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30 hover:bg-blue-600/30'
                          : 'bg-white/5 text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      {isSelected ? 'Active' : 'Focus'}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-2xl border border-white/10 bg-[#0B1326] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-white">Recent Activity</h2>
            <p className="text-xs text-slate-400">Live log of completed sessions, tasks, and Smart Return recoveries</p>
          </div>
          <button
            type="button"
            onClick={() => openWorkspaceTab('smart-return')}
            className="whitespace-nowrap text-xs font-medium text-blue-300 transition-colors hover:text-blue-200"
          >
            Smart Return Log
          </button>
        </div>

        {activities.length === 0 ? (
          <p className="text-sm text-slate-400">No study activity recorded yet. Start your first focus session.</p>
        ) : (
          <div className="divide-y divide-white/10">
            {activities.slice(0, 5).map((item) => (
              <div key={item.id} className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3 min-w-0">
                  {item.type === 'smart-return' ? (
                    <ShieldCheck className="h-4 w-4 shrink-0 text-blue-400" />
                  ) : item.type === 'task-completed' ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Clock className="h-4 w-4 shrink-0 text-violet-400" />
                  )}
                  <div className="min-w-0">
                    <span className="text-sm font-medium text-white">{item.title}</span>
                    <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
                    <span className="text-sm text-slate-400">{item.detail}</span>
                  </div>
                </div>
                <span className="shrink-0 font-mono text-xs tabular-nums text-slate-500">
                  {formatRelativeTime(item.timestamp)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
