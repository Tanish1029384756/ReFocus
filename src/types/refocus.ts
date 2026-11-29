export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

export type DashboardTab =
  | 'overview'
  | 'goals'
  | 'focus'
  | 'smart-return'
  | 'analytics'
  | 'settings';

export type AmbientTheme = 'midnight-study' | 'deep-navy' | 'indigo-aurora' | 'minimal-slate';

export type AmbientSound = 'silent' | 'rain' | 'brown-noise' | 'deep-pad';

export interface StudyTask {
  id: string;
  subject: string;
  title: string;
  originalGoal: string;
  nextStep: string;
  targetSessions: number;
  completedSessions: number;
  completed: boolean;
  dueLabel: string;
  createdAt: number;
}

export interface FocusSessionLog {
  id: string;
  taskId: string;
  taskTitle: string;
  subject: string;
  mode: TimerMode;
  durationMinutes: number;
  completedAt: number;
  dayKey: string; // YYYY-MM-DD
}

export type SmartReturnOutcome = 'resumed' | 'break' | 'changed-task' | 'pending';

export interface SmartReturnEvent {
  id: string;
  taskId: string;
  subject: string;
  taskTitle: string;
  originalGoal: string;
  nextStep: string;
  remainingSeconds: number;
  interruptedAt: number;
  returnedAt: number;
  awaySeconds: number;
  outcome: SmartReturnOutcome;
  isSimulated?: boolean;
}

export interface SmartReturnCheckpoint {
  taskId: string;
  subject: string;
  taskTitle: string;
  originalGoal: string;
  nextStep: string;
  remainingSeconds: number;
  totalSeconds: number;
  hiddenAt: number;
  wasRunning: boolean;
}

export interface TimerState {
  mode: TimerMode;
  remainingSeconds: number;
  totalSeconds: number;
  isRunning: boolean;
  endTimestamp: number | null;
  sessionStartedAt: number | null;
}

export interface UserSettings {
  focusMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  dailyGoalMinutes: number;
  smartReturnThresholdSeconds: number;
  autoPauseOnTabLeave: boolean;
  soundChimeEnabled: boolean;
  ambientTheme: AmbientTheme;
  ambientSound: AmbientSound;
}

export interface ActivityItem {
  id: string;
  type: 'session' | 'task-completed' | 'smart-return';
  title: string;
  detail: string;
  timestamp: number;
}
