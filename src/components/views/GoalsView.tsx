import React, { useMemo, useState } from 'react';
import { CheckCircle2, Circle, Pencil, Play, Plus, Search, Trash2, X } from 'lucide-react';
import { useRefocus } from '../../context/RefocusContext';
import { StudyTask } from '../../types/refocus';

type FilterState = 'all' | 'active' | 'completed';

export function GoalsView() {
  const {
    tasks,
    activeTask,
    setActiveTaskId,
    addTask,
    updateTask,
    toggleTaskCompleted,
    deleteTask,
    openWorkspaceTab,
  } = useRefocus();

  const [filter, setFilter] = useState<FilterState>('all');
  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<StudyTask | null>(null);

  const [subject, setSubject] = useState('');
  const [title, setTitle] = useState('');
  const [originalGoal, setOriginalGoal] = useState('');
  const [nextStep, setNextStep] = useState('');
  const [targetSessions, setTargetSessions] = useState(2);
  const [dueLabel, setDueLabel] = useState('Today · 6:00 PM');

  const openCreateForm = () => {
    setEditingTask(null);
    setSubject('');
    setTitle('');
    setOriginalGoal('');
    setNextStep('');
    setTargetSessions(2);
    setDueLabel('Today · 6:00 PM');
    setIsFormOpen(true);
  };

  const openEditForm = (task: StudyTask) => {
    setEditingTask(task);
    setSubject(task.subject);
    setTitle(task.title);
    setOriginalGoal(task.originalGoal);
    setNextStep(task.nextStep);
    setTargetSessions(task.targetSessions);
    setDueLabel(task.dueLabel);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !title.trim()) return;

    const cleanGoal = originalGoal.trim() || `Complete ${title.trim()}`;
    const cleanNext = nextStep.trim() || 'Start first focused block.';

    if (editingTask) {
      updateTask(editingTask.id, {
        subject: subject.trim(),
        title: title.trim(),
        originalGoal: cleanGoal,
        nextStep: cleanNext,
        targetSessions: Math.max(1, targetSessions),
        dueLabel: dueLabel.trim() || 'Flexible',
      });
    } else {
      const created = addTask({
        subject: subject.trim(),
        title: title.trim(),
        originalGoal: cleanGoal,
        nextStep: cleanNext,
        targetSessions: Math.max(1, targetSessions),
        dueLabel: dueLabel.trim() || 'Flexible',
      });
      setActiveTaskId(created.id);
    }
    setIsFormOpen(false);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (filter === 'active' && t.completed) return false;
      if (filter === 'completed' && !t.completed) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.subject.toLowerCase().includes(q) ||
          t.title.toLowerCase().includes(q) ||
          t.originalGoal.toLowerCase().includes(q) ||
          t.nextStep.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [tasks, filter, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-white">My Goals</h1>
          <p className="mt-1 text-sm text-slate-400">
            Define clear study goals and your immediate next step so Smart Return brings you right back into flow.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500"
        >
          <Plus className="h-4 w-4" />
          New Study Goal
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex items-center gap-1 self-start rounded-xl border border-white/10 bg-[#0B1326] p-1">
          {(['all', 'active', 'completed'] as FilterState[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                filter === item
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by subject or task..."
            className="w-full rounded-xl border border-white/10 bg-[#0B1326] py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Create / Edit Modal */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040812]/80 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSubmit}
            className="animate-refocus-in w-full max-w-lg rounded-2xl border border-white/10 bg-[#0B1326] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-white">
                {editingTask ? 'Edit Study Goal' : 'Create Study Goal'}
              </h2>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">Subject / Course</label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Mathematics"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060B18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">Target Sessions (25m)</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={targetSessions}
                    onChange={(e) => setTargetSessions(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060B18] px-3.5 py-2.5 font-mono text-sm tabular-nums text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">Task Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Integration Practice"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060B18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">Original Goal</label>
                <input
                  type="text"
                  value={originalGoal}
                  onChange={(e) => setOriginalGoal(e.target.value)}
                  placeholder="e.g. Complete 15 practice problems."
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060B18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">Immediate Next Step</label>
                <input
                  type="text"
                  value={nextStep}
                  onChange={(e) => setNextStep(e.target.value)}
                  placeholder="e.g. Solve question number 8."
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060B18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">Schedule / Due</label>
                <input
                  type="text"
                  value={dueLabel}
                  onChange={(e) => setDueLabel(e.target.value)}
                  placeholder="e.g. Today · 5:00 PM"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#060B18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-500"
              >
                {editingTask ? 'Save Changes' : 'Create Goal'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Goals List */}
      {filteredTasks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-[#0B1326] p-10 text-center">
          <p className="text-sm text-slate-300">No study goals match your filter.</p>
          <button
            type="button"
            onClick={openCreateForm}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
          >
            <Plus className="h-4 w-4" />
            Create Your First Goal
          </button>
        </div>
      ) : (
        <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0B1326]">
          {filteredTasks.map((task) => {
            const isSelected = activeTask?.id === task.id;
            const progressPct = Math.min(100, Math.round((task.completedSessions / Math.max(1, task.targetSessions)) * 100));

            return (
              <div
                key={task.id}
                className={`flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-white/[0.02] lg:flex-row lg:items-center ${
                  isSelected ? 'bg-blue-500/[0.04]' : ''
                }`}
              >
                <div className="flex min-w-0 flex-1 items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => toggleTaskCompleted(task.id)}
                    aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                    className="mt-0.5 shrink-0 text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                      <span className="font-medium text-blue-300">{task.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span>{task.dueLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {task.completedSessions}/{task.targetSessions} sessions ({progressPct}%)
                      </span>
                      {isSelected && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-violet-300">Active Focus Target</span>
                        </>
                      )}
                    </div>

                    <h3
                      className={`mt-1 text-base font-semibold ${
                        task.completed ? 'text-slate-400 line-through' : 'text-white'
                      }`}
                    >
                      {task.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-300">
                      <span className="text-slate-400">Goal: </span>
                      {task.originalGoal}
                    </p>
                    <p className="mt-0.5 text-sm text-blue-200/90">
                      <span className="text-slate-400">Next step: </span>
                      {task.nextStep}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-8 lg:pl-0">
                  {!task.completed && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTaskId(task.id);
                        openWorkspaceTab('focus');
                      }}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Focus Now
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => openEditForm(task)}
                    aria-label={`Edit ${task.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteTask(task.id)}
                    aria-label={`Delete ${task.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-slate-400 transition-colors hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
