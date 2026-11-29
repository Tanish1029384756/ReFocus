import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityItem,
  DashboardTab,
  FocusSessionLog,
  SmartReturnCheckpoint,
  SmartReturnEvent,
  StudyTask,
  TimerMode,
  TimerState,
  UserSettings,
} from '../types/refocus';
import { audioEngine } from '../utils/audio';
import { getDayKey } from '../utils/time';

const STORAGE_KEY = 'refocus_app_state_v1';
const CHECKPOINT_KEY = 'refocus_visibility_checkpoint_v1';

interface PersistedState {
  tasks: StudyTask[];
  activeTaskId: string;
  timer: TimerState;
  sessions: FocusSessionLog[];
  smartReturnEvents: SmartReturnEvent[];
  activities: ActivityItem[];
  settings: UserSettings;
  streakDays: number;
  pendingRecovery: SmartReturnEvent | null;
}

function daysAgoKey(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return getDayKey(d);
}

function createInitialSeed(): PersistedState {
  const now = Date.now();
  const tasks: StudyTask[] = [
    {
      id: 'task-math-integration',
      subject: 'Mathematics',
      title: 'Integration Practice',
      originalGoal: 'Complete 15 practice problems.',
      nextStep: 'Solve question number 8.',
      targetSessions: 3,
      completedSessions: 1,
      completed: false,
      dueLabel: 'Today · 5:00 PM',
      createdAt: now - 1000 * 60 * 180,
    },
    {
      id: 'task-cs-graphs',
      subject: 'Computer Science',
      title: 'Graph Traversal & BFS Proofs',
      originalGoal: 'Implement shortest-path BFS and annotate time complexity.',
      nextStep: 'Write edge-case tests for disconnected components.',
      targetSessions: 2,
      completedSessions: 1,
      completed: false,
      dueLabel: 'Today · 8:30 PM',
      createdAt: now - 1000 * 60 * 240,
    },
    {
      id: 'task-chem-kinetics',
      subject: 'Organic Chemistry',
      title: 'Reaction Mechanisms Review',
      originalGoal: 'Summarize SN1 vs SN2 stereochemistry flashcards.',
      nextStep: 'Review polar protic solvent examples on page 14.',
      targetSessions: 2,
      completedSessions: 0,
      completed: false,
      dueLabel: 'Tomorrow · 11:00 AM',
      createdAt: now - 1000 * 60 * 320,
    },
    {
      id: 'task-econ-notes',
      subject: 'Macroeconomics',
      title: 'Monetary Policy Case Brief',
      originalGoal: 'Outline central bank rate transmission summary.',
      nextStep: 'Finalize conclusion paragraph.',
      targetSessions: 1,
      completedSessions: 1,
      completed: true,
      dueLabel: 'Completed today',
      createdAt: now - 1000 * 60 * 400,
    },
  ];

  const sessions: FocusSessionLog[] = [
    {
      id: 'sess-6',
      taskId: 'task-math-integration',
      taskTitle: 'Integration Practice',
      subject: 'Mathematics',
      mode: 'focus',
      durationMinutes: 25,
      completedAt: now - 1000 * 60 * 95,
      dayKey: daysAgoKey(0),
    },
    {
      id: 'sess-5',
      taskId: 'task-econ-notes',
      taskTitle: 'Monetary Policy Case Brief',
      subject: 'Macroeconomics',
      mode: 'focus',
      durationMinutes: 25,
      completedAt: now - 1000 * 60 * 150,
      dayKey: daysAgoKey(0),
    },
    {
      id: 'sess-4',
      taskId: 'task-cs-graphs',
      taskTitle: 'Graph Traversal & BFS Proofs',
      subject: 'Computer Science',
      mode: 'focus',
      durationMinutes: 25,
      completedAt: now - 1000 * 60 * 60 * 24,
      dayKey: daysAgoKey(1),
    },
    {
      id: 'sess-3',
      taskId: 'task-cs-graphs',
      taskTitle: 'Graph Traversal & BFS Proofs',
      subject: 'Computer Science',
      mode: 'focus',
      durationMinutes: 50,
      completedAt: now - 1000 * 60 * 60 * 48,
      dayKey: daysAgoKey(2),
    },
    {
      id: 'sess-2',
      taskId: 'task-chem-kinetics',
      taskTitle: 'Reaction Mechanisms Review',
      subject: 'Organic Chemistry',
      mode: 'focus',
      durationMinutes: 65,
      completedAt: now - 1000 * 60 * 60 * 72,
      dayKey: daysAgoKey(3),
    },
    {
      id: 'sess-1',
      taskId: 'task-math-integration',
      taskTitle: 'Integration Practice',
      subject: 'Mathematics',
      mode: 'focus',
      durationMinutes: 40,
      completedAt: now - 1000 * 60 * 60 * 96,
      dayKey: daysAgoKey(4),
    },
    {
      id: 'sess-0',
      taskId: 'task-math-integration',
      taskTitle: 'Integration Practice',
      subject: 'Mathematics',
      mode: 'focus',
      durationMinutes: 75,
      completedAt: now - 1000 * 60 * 60 * 120,
      dayKey: daysAgoKey(5),
    },
    {
      id: 'sess-prev',
      taskId: 'task-econ-notes',
      taskTitle: 'Monetary Policy Case Brief',
      subject: 'Macroeconomics',
      mode: 'focus',
      durationMinutes: 35,
      completedAt: now - 1000 * 60 * 60 * 144,
      dayKey: daysAgoKey(6),
    },
  ];

  const smartReturnEvents: SmartReturnEvent[] = [
    {
      id: 'sr-seed-1',
      taskId: 'task-math-integration',
      subject: 'Mathematics',
      taskTitle: 'Integration Practice',
      originalGoal: 'Complete 15 practice problems.',
      nextStep: 'Solve question number 8.',
      remainingSeconds: 18 * 60 + 42,
      interruptedAt: now - 1000 * 60 * 45,
      returnedAt: now - 1000 * 60 * 44,
      awaySeconds: 48,
      outcome: 'resumed',
    },
  ];

  const activities: ActivityItem[] = [
    {
      id: 'act-1',
      type: 'smart-return',
      title: 'Recovered focus via Smart Return',
      detail: 'Mathematics — Integration Practice · Resumed with 18:42 left',
      timestamp: now - 1000 * 60 * 44,
    },
    {
      id: 'act-2',
      type: 'session',
      title: 'Completed 25m focus session',
      detail: 'Mathematics — Integration Practice',
      timestamp: now - 1000 * 60 * 95,
    },
    {
      id: 'act-3',
      type: 'task-completed',
      title: 'Completed study task',
      detail: 'Macroeconomics — Monetary Policy Case Brief',
      timestamp: now - 1000 * 60 * 140,
    },
  ];

  const settings: UserSettings = {
    focusMinutes: 25,
    shortBreakMinutes: 5,
    longBreakMinutes: 15,
    dailyGoalMinutes: 120,
    smartReturnThresholdSeconds: 3,
    autoPauseOnTabLeave: true,
    soundChimeEnabled: true,
    ambientTheme: 'midnight-study',
    ambientSound: 'silent',
  };

  return {
    tasks,
    activeTaskId: 'task-math-integration',
    timer: {
      mode: 'focus',
      remainingSeconds: 18 * 60 + 42, // Matches 18:42 example progress ready to continue
      totalSeconds: 25 * 60,
      isRunning: false,
      endTimestamp: null,
      sessionStartedAt: now - 1000 * 60 * 6,
    },
    sessions,
    smartReturnEvents,
    activities,
    settings,
    streakDays: 7,
    pendingRecovery: null,
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSeed();
    const parsed = JSON.parse(raw) as PersistedState;
    if (!parsed || !Array.isArray(parsed.tasks) || !parsed.timer || !parsed.settings) {
      return createInitialSeed();
    }

    // Reconcile running timer across page refreshes accurately
    let reconciledTimer = { ...parsed.timer };
    if (reconciledTimer.isRunning && reconciledTimer.endTimestamp) {
      const diff = Math.ceil((reconciledTimer.endTimestamp - Date.now()) / 1000);
      if (diff <= 0) {
        reconciledTimer = {
          ...reconciledTimer,
          remainingSeconds: 0,
          isRunning: false,
          endTimestamp: null,
        };
      } else {
        reconciledTimer = {
          ...reconciledTimer,
          remainingSeconds: diff,
        };
      }
    }

    return {
      ...parsed,
      timer: reconciledTimer,
    };
  } catch {
    return createInitialSeed();
  }
}

interface RefocusContextValue {
  viewMode: 'landing' | 'app';
  setViewMode: (mode: 'landing' | 'app') => void;
  activeTab: DashboardTab;
  setActiveTab: (tab: DashboardTab) => void;
  openWorkspaceTab: (tab: DashboardTab) => void;

  tasks: StudyTask[];
  activeTask: StudyTask | null;
  setActiveTaskId: (id: string) => void;
  addTask: (task: Omit<StudyTask, 'id' | 'completedSessions' | 'completed' | 'createdAt'>) => StudyTask;
  updateTask: (id: string, patch: Partial<StudyTask>) => void;
  toggleTaskCompleted: (id: string) => void;
  deleteTask: (id: string) => void;

  timer: TimerState;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: (newMode?: TimerMode) => void;
  setTimerMode: (mode: TimerMode) => void;
  completeSessionNow: () => void;
  justCompletedMode: TimerMode | null;
  dismissCelebration: () => void;

  sessions: FocusSessionLog[];
  smartReturnEvents: SmartReturnEvent[];
  activities: ActivityItem[];
  streakDays: number;
  settings: UserSettings;
  updateSettings: (patch: Partial<UserSettings>) => void;

  pendingRecovery: SmartReturnEvent | null;
  resolveRecovery: (action: 'resumed' | 'break' | 'changed-task', nextStepOverride?: string) => void;
  dismissRecovery: () => void;
  triggerSmartReturnPreview: () => void;

  focusMinutesToday: number;
  completedSessionsToday: number;
  tasksCompletedCount: number;
  weeklyChartData: { key: string; label: string; shortDate: string; minutes: number }[];
  resetDemoData: () => void;
}

const RefocusContext = createContext<RefocusContextValue | null>(null);

export function RefocusProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [viewMode, setViewMode] = useState<'landing' | 'app'>('landing');
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [justCompletedMode, setJustCompletedMode] = useState<TimerMode | null>(null);

  const stateRef = useRef(state);
  stateRef.current = state;

  // Persist to localStorage whenever state updates
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota issues
    }
  }, [state]);

  // Sync ambient audio with settings & active focus state
  useEffect(() => {
    if (viewMode === 'app' && activeTab === 'focus' && state.timer.isRunning && state.timer.mode === 'focus') {
      audioEngine.setAmbientSound(state.settings.ambientSound);
    } else if (state.settings.ambientSound === 'silent' || viewMode === 'landing') {
      audioEngine.stopAmbient();
    }
  }, [state.settings.ambientSound, state.timer.isRunning, state.timer.mode, viewMode, activeTab]);

  const activeTask = useMemo(() => {
    return state.tasks.find((t) => t.id === state.activeTaskId) || state.tasks[0] || null;
  }, [state.tasks, state.activeTaskId]);

  const handleSessionCompletion = useCallback((completedMode: TimerMode, explicitDurationMin?: number) => {
    setState((prev) => {
      const task = prev.tasks.find((t) => t.id === prev.activeTaskId) || prev.tasks[0];
      const now = Date.now();
      const durationMin =
        explicitDurationMin ??
        (completedMode === 'focus'
          ? prev.settings.focusMinutes
          : completedMode === 'shortBreak'
            ? prev.settings.shortBreakMinutes
            : prev.settings.longBreakMinutes);

      const nextSessions =
        completedMode === 'focus' && task
          ? [
              {
                id: `sess-${now}`,
                taskId: task.id,
                taskTitle: task.title,
                subject: task.subject,
                mode: completedMode,
                durationMinutes: durationMin,
                completedAt: now,
                dayKey: getDayKey(new Date(now)),
              },
              ...prev.sessions,
            ]
          : prev.sessions;

      const nextTasks =
        completedMode === 'focus' && task
          ? prev.tasks.map((t) =>
              t.id === task.id
                ? { ...t, completedSessions: t.completedSessions + 1 }
                : t
            )
          : prev.tasks;

      const nextActivities: ActivityItem[] =
        completedMode === 'focus' && task
          ? [
              {
                id: `act-${now}`,
                type: 'session',
                title: `Completed ${durationMin}m focus session`,
                detail: `${task.subject} — ${task.title}`,
                timestamp: now,
              },
              ...prev.activities.slice(0, 19),
            ]
          : prev.activities;

      return {
        ...prev,
        tasks: nextTasks,
        sessions: nextSessions,
        activities: nextActivities,
        timer: {
          ...prev.timer,
          remainingSeconds: 0,
          isRunning: false,
          endTimestamp: null,
          sessionStartedAt: null,
        },
      };
    });

    setJustCompletedMode(completedMode);
    if (stateRef.current.settings.soundChimeEnabled) {
      audioEngine.playCompletionChime();
    }
  }, []);

  // Accurate clock tick using endTimestamp
  useEffect(() => {
    if (!state.timer.isRunning || !state.timer.endTimestamp) return;

    const interval = window.setInterval(() => {
      const endTs = stateRef.current.timer.endTimestamp;
      if (!endTs) return;
      const remaining = Math.max(0, Math.ceil((endTs - Date.now()) / 1000));
      if (remaining <= 0) {
        window.clearInterval(interval);
        handleSessionCompletion(stateRef.current.timer.mode);
      } else if (remaining !== stateRef.current.timer.remainingSeconds) {
        setState((prev) => ({
          ...prev,
          timer: {
            ...prev.timer,
            remainingSeconds: remaining,
          },
        }));
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [state.timer.isRunning, state.timer.endTimestamp, handleSessionCompletion]);

  // SIGNATURE FEATURE: Real Page Visibility API Detection & Checkpoint Persistence
  useEffect(() => {
    const handleVisibilityChange = () => {
      const current = stateRef.current;
      const task = current.tasks.find((t) => t.id === current.activeTaskId) || current.tasks[0];

      if (document.visibilityState === 'hidden') {
        const isInProgressFocus =
          current.timer.mode === 'focus' &&
          (current.timer.isRunning ||
            (current.timer.remainingSeconds > 0 && current.timer.remainingSeconds < current.timer.totalSeconds));

        if (!isInProgressFocus || !task) {
          localStorage.removeItem(CHECKPOINT_KEY);
          return;
        }

        const now = Date.now();
        const exactRemaining =
          current.timer.isRunning && current.timer.endTimestamp
            ? Math.max(1, Math.ceil((current.timer.endTimestamp - now) / 1000))
            : current.timer.remainingSeconds;

        const checkpoint: SmartReturnCheckpoint = {
          taskId: task.id,
          subject: task.subject,
          taskTitle: task.title,
          originalGoal: task.originalGoal,
          nextStep: task.nextStep,
          remainingSeconds: exactRemaining,
          totalSeconds: current.timer.totalSeconds,
          hiddenAt: now,
          wasRunning: current.timer.isRunning,
        };

        try {
          localStorage.setItem(CHECKPOINT_KEY, JSON.stringify(checkpoint));
        } catch {
          // ignore
        }

        // If auto-pause on tab switch is enabled, freeze exact remaining time cleanly
        if (current.settings.autoPauseOnTabLeave && current.timer.isRunning) {
          setState((prev) => ({
            ...prev,
            timer: {
              ...prev.timer,
              remainingSeconds: exactRemaining,
              isRunning: false,
              endTimestamp: null,
            },
          }));
        }
      } else if (document.visibilityState === 'visible') {
        try {
          const rawCheckpoint = localStorage.getItem(CHECKPOINT_KEY);
          if (!rawCheckpoint) return;
          localStorage.removeItem(CHECKPOINT_KEY);

          const checkpoint = JSON.parse(rawCheckpoint) as SmartReturnCheckpoint;
          const now = Date.now();
          const awaySeconds = Math.max(0, Math.round((now - checkpoint.hiddenAt) / 1000));

          // Avoid showing recovery modal for trivial quick tab flickers
          if (awaySeconds < current.settings.smartReturnThresholdSeconds) {
            // If we paused on leave for a < threshold flicker and it was running, smoothly resume
            if (current.settings.autoPauseOnTabLeave && checkpoint.wasRunning) {
              setState((prev) => ({
                ...prev,
                timer: {
                  ...prev.timer,
                  remainingSeconds: checkpoint.remainingSeconds,
                  isRunning: true,
                  endTimestamp: Date.now() + checkpoint.remainingSeconds * 1000,
                },
              }));
            }
            return;
          }

          // Compute accurate remaining time
          let remainingOnReturn = checkpoint.remainingSeconds;
          if (!current.settings.autoPauseOnTabLeave && checkpoint.wasRunning) {
            remainingOnReturn = Math.max(0, checkpoint.remainingSeconds - awaySeconds);
          }

          // If session finished while user was away and auto-pause was off
          if (remainingOnReturn <= 0) {
            handleSessionCompletion('focus');
            return;
          }

          const recoveryEvent: SmartReturnEvent = {
            id: `sr-${now}`,
            taskId: checkpoint.taskId,
            subject: checkpoint.subject,
            taskTitle: checkpoint.taskTitle,
            originalGoal: checkpoint.originalGoal,
            nextStep: checkpoint.nextStep,
            remainingSeconds: remainingOnReturn,
            interruptedAt: checkpoint.hiddenAt,
            returnedAt: now,
            awaySeconds,
            outcome: 'pending',
          };

          setState((prev) => ({
            ...prev,
            pendingRecovery: recoveryEvent,
            timer: {
              ...prev.timer,
              remainingSeconds: remainingOnReturn,
              isRunning: false,
              endTimestamp: null,
            },
          }));
        } catch {
          localStorage.removeItem(CHECKPOINT_KEY);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [handleSessionCompletion]);

  const openWorkspaceTab = useCallback((tab: DashboardTab) => {
    setActiveTab(tab);
    setViewMode('app');
  }, []);

  const setActiveTaskId = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      activeTaskId: id,
    }));
  }, []);

  const addTask = useCallback(
    (taskInput: Omit<StudyTask, 'id' | 'completedSessions' | 'completed' | 'createdAt'>) => {
      const newTask: StudyTask = {
        ...taskInput,
        id: `task-${Date.now()}`,
        completedSessions: 0,
        completed: false,
        createdAt: Date.now(),
      };
      setState((prev) => ({
        ...prev,
        tasks: [newTask, ...prev.tasks],
        activeTaskId: prev.activeTaskId || newTask.id,
      }));
      return newTask;
    },
    []
  );

  const updateTask = useCallback((id: string, patch: Partial<StudyTask>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));
  }, []);

  const toggleTaskCompleted = useCallback((id: string) => {
    setState((prev) => {
      const target = prev.tasks.find((t) => t.id === id);
      const nextCompleted = target ? !target.completed : false;
      const now = Date.now();
      const nextActivities: ActivityItem[] =
        target && nextCompleted
          ? [
              {
                id: `act-${now}`,
                type: 'task-completed',
                title: 'Completed study task',
                detail: `${target.subject} — ${target.title}`,
                timestamp: now,
              },
              ...prev.activities.slice(0, 19),
            ]
          : prev.activities;

      return {
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === id ? { ...t, completed: nextCompleted } : t)),
        activities: nextActivities,
      };
    });
  }, []);

  const deleteTask = useCallback((id: string) => {
    setState((prev) => {
      const remaining = prev.tasks.filter((t) => t.id !== id);
      const nextActive = prev.activeTaskId === id ? remaining[0]?.id || '' : prev.activeTaskId;
      return {
        ...prev,
        tasks: remaining,
        activeTaskId: nextActive,
      };
    });
  }, []);

  const getDurationForMode = useCallback((mode: TimerMode, settings: UserSettings) => {
    if (mode === 'focus') return settings.focusMinutes * 60;
    if (mode === 'shortBreak') return settings.shortBreakMinutes * 60;
    return settings.longBreakMinutes * 60;
  }, []);

  const startTimer = useCallback(() => {
    setJustCompletedMode(null);
    setState((prev) => {
      const seconds =
        prev.timer.remainingSeconds > 0
          ? prev.timer.remainingSeconds
          : getDurationForMode(prev.timer.mode, prev.settings);
      const now = Date.now();
      return {
        ...prev,
        timer: {
          ...prev.timer,
          remainingSeconds: seconds,
          isRunning: true,
          endTimestamp: now + seconds * 1000,
          sessionStartedAt: prev.timer.sessionStartedAt || now,
        },
      };
    });
  }, [getDurationForMode]);

  const pauseTimer = useCallback(() => {
    setState((prev) => {
      const exactRemaining =
        prev.timer.isRunning && prev.timer.endTimestamp
          ? Math.max(0, Math.ceil((prev.timer.endTimestamp - Date.now()) / 1000))
          : prev.timer.remainingSeconds;
      return {
        ...prev,
        timer: {
          ...prev.timer,
          remainingSeconds: exactRemaining,
          isRunning: false,
          endTimestamp: null,
        },
      };
    });
  }, []);

  const resetTimer = useCallback(
    (newMode?: TimerMode) => {
      setJustCompletedMode(null);
      setState((prev) => {
        const mode = newMode || prev.timer.mode;
        const duration = getDurationForMode(mode, prev.settings);
        return {
          ...prev,
          timer: {
            mode,
            remainingSeconds: duration,
            totalSeconds: duration,
            isRunning: false,
            endTimestamp: null,
            sessionStartedAt: null,
          },
        };
      });
    },
    [getDurationForMode]
  );

  const setTimerMode = useCallback(
    (mode: TimerMode) => {
      resetTimer(mode);
    },
    [resetTimer]
  );

  const completeSessionNow = useCallback(() => {
    const elapsedSec = stateRef.current.timer.totalSeconds - stateRef.current.timer.remainingSeconds;
    const loggedMinutes = Math.max(1, Math.round(elapsedSec / 60) || stateRef.current.settings.focusMinutes);
    handleSessionCompletion(stateRef.current.timer.mode, loggedMinutes);
  }, [handleSessionCompletion]);

  const dismissCelebration = useCallback(() => {
    setJustCompletedMode(null);
  }, []);

  const updateSettings = useCallback(
    (patch: Partial<UserSettings>) => {
      setState((prev) => {
        const nextSettings = { ...prev.settings, ...patch };
        let nextTimer = prev.timer;
        // If user updates duration while timer is idle & untouched, update display duration cleanly
        if (!prev.timer.isRunning && prev.timer.remainingSeconds === prev.timer.totalSeconds) {
          const newDur = getDurationForMode(prev.timer.mode, nextSettings);
          nextTimer = {
            ...prev.timer,
            remainingSeconds: newDur,
            totalSeconds: newDur,
          };
        }
        return {
          ...prev,
          settings: nextSettings,
          timer: nextTimer,
        };
      });
    },
    [getDurationForMode]
  );

  const resolveRecovery = useCallback(
    (action: 'resumed' | 'break' | 'changed-task', nextStepOverride?: string) => {
      setState((prev) => {
        if (!prev.pendingRecovery) return prev;
        const now = Date.now();
        const updatedNextStep = nextStepOverride?.trim() || prev.pendingRecovery.nextStep;

        const finalizedEvent: SmartReturnEvent = {
          ...prev.pendingRecovery,
          nextStep: updatedNextStep,
          outcome: action,
        };

        const nextTasks = prev.tasks.map((t) =>
          t.id === finalizedEvent.taskId ? { ...t, nextStep: updatedNextStep } : t
        );

        let nextTimer = prev.timer;
        if (action === 'resumed') {
          const secs = finalizedEvent.remainingSeconds > 0 ? finalizedEvent.remainingSeconds : prev.settings.focusMinutes * 60;
          nextTimer = {
            ...prev.timer,
            mode: 'focus',
            remainingSeconds: secs,
            isRunning: true,
            endTimestamp: now + secs * 1000,
          };
        } else if (action === 'break') {
          const breakSecs = prev.settings.shortBreakMinutes * 60;
          nextTimer = {
            mode: 'shortBreak',
            remainingSeconds: breakSecs,
            totalSeconds: breakSecs,
            isRunning: true,
            endTimestamp: now + breakSecs * 1000,
            sessionStartedAt: now,
          };
        } else if (action === 'changed-task') {
          nextTimer = {
            ...prev.timer,
            isRunning: false,
            endTimestamp: null,
          };
        }

        const actionLabel =
          action === 'resumed'
            ? `Resumed with ${Math.floor(finalizedEvent.remainingSeconds / 60)}m left`
            : action === 'break'
              ? 'Switched to 5m recovery break'
              : 'Selected a new study task';

        const nextActivities: ActivityItem[] = [
          {
            id: `act-sr-${now}`,
            type: 'smart-return',
            title: 'Recovered focus via Smart Return',
            detail: `${finalizedEvent.subject} — ${finalizedEvent.taskTitle} · ${actionLabel}`,
            timestamp: now,
          },
          ...prev.activities.slice(0, 19),
        ];

        return {
          ...prev,
          tasks: nextTasks,
          timer: nextTimer,
          pendingRecovery: null,
          smartReturnEvents: [finalizedEvent, ...prev.smartReturnEvents.slice(0, 29)],
          activities: nextActivities,
        };
      });

      if (action === 'resumed' || action === 'break') {
        setViewMode('app');
        setActiveTab('focus');
      } else if (action === 'changed-task') {
        setViewMode('app');
        setActiveTab('goals');
      }
    },
    []
  );

  const dismissRecovery = useCallback(() => {
    setState((prev) => ({
      ...prev,
      pendingRecovery: null,
    }));
  }, []);

  const triggerSmartReturnPreview = useCallback(() => {
    setState((prev) => {
      const task = prev.tasks.find((t) => t.id === prev.activeTaskId) || prev.tasks[0];
      if (!task) return prev;
      const now = Date.now();
      const remaining =
        prev.timer.mode === 'focus' && prev.timer.remainingSeconds > 0
          ? prev.timer.remainingSeconds
          : 18 * 60 + 42;

      return {
        ...prev,
        pendingRecovery: {
          id: `sr-sim-${now}`,
          taskId: task.id,
          subject: task.subject,
          taskTitle: task.title,
          originalGoal: task.originalGoal,
          nextStep: task.nextStep,
          remainingSeconds: remaining,
          interruptedAt: now - 42 * 1000,
          returnedAt: now,
          awaySeconds: 42,
          outcome: 'pending',
          isSimulated: true,
        },
        timer: {
          ...prev.timer,
          mode: 'focus',
          remainingSeconds: remaining,
          isRunning: false,
          endTimestamp: null,
        },
      };
    });
  }, []);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(CHECKPOINT_KEY);
    setState(createInitialSeed());
  }, []);

  // Derived real metrics
  const todayKey = getDayKey();
  const focusMinutesToday = useMemo(() => {
    return state.sessions
      .filter((s) => s.dayKey === todayKey && s.mode === 'focus')
      .reduce((acc, s) => acc + s.durationMinutes, 0);
  }, [state.sessions, todayKey]);

  const completedSessionsToday = useMemo(() => {
    return state.sessions.filter((s) => s.dayKey === todayKey && s.mode === 'focus').length;
  }, [state.sessions, todayKey]);

  const tasksCompletedCount = useMemo(() => {
    return state.tasks.filter((t) => t.completed).length;
  }, [state.tasks]);

  const weeklyChartData = useMemo(() => {
    const days: { key: string; label: string; shortDate: string; minutes: number }[] = [];
    const weekdayFmt = new Intl.DateTimeFormat('en-US', { weekday: 'short' });
    const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = getDayKey(d);
      const minutes = state.sessions
        .filter((s) => s.dayKey === key && s.mode === 'focus')
        .reduce((acc, s) => acc + s.durationMinutes, 0);
      days.push({
        key,
        label: i === 0 ? 'Today' : weekdayFmt.format(d),
        shortDate: dateFmt.format(d),
        minutes,
      });
    }
    return days;
  }, [state.sessions]);

  const value: RefocusContextValue = {
    viewMode,
    setViewMode,
    activeTab,
    setActiveTab,
    openWorkspaceTab,
    tasks: state.tasks,
    activeTask,
    setActiveTaskId,
    addTask,
    updateTask,
    toggleTaskCompleted,
    deleteTask,
    timer: state.timer,
    startTimer,
    pauseTimer,
    resetTimer,
    setTimerMode,
    completeSessionNow,
    justCompletedMode,
    dismissCelebration,
    sessions: state.sessions,
    smartReturnEvents: state.smartReturnEvents,
    activities: state.activities,
    streakDays: state.streakDays,
    settings: state.settings,
    updateSettings,
    pendingRecovery: state.pendingRecovery,
    resolveRecovery,
    dismissRecovery,
    triggerSmartReturnPreview,
    focusMinutesToday,
    completedSessionsToday,
    tasksCompletedCount,
    weeklyChartData,
    resetDemoData,
  };

  return <RefocusContext.Provider value={value}>{children}</RefocusContext.Provider>;
}

export function useRefocus() {
  const ctx = useContext(RefocusContext);
  if (!ctx) throw new Error('useRefocus must be used within RefocusProvider');
  return ctx;
}
