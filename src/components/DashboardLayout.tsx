import React, { useState } from 'react';
import {
  BarChart3,
  Clock,
  Home,
  LayoutDashboard,
  Menu,
  Settings,
  ShieldCheck,
  Target,
  X,
} from 'lucide-react';
import { useRefocus } from '../context/RefocusContext';
import { DashboardTab } from '../types/refocus';
import { formatClock } from '../utils/time';
import { AnalyticsView } from './views/AnalyticsView';
import { FocusRoomView } from './views/FocusRoomView';
import { GoalsView } from './views/GoalsView';
import { OverviewView } from './views/OverviewView';
import { SettingsView } from './views/SettingsView';
import { SmartReturnView } from './views/SmartReturnView';

const NAV_ITEMS: { id: DashboardTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'goals', label: 'My Goals', icon: Target },
  { id: 'focus', label: 'Focus Room', icon: Clock },
  { id: 'smart-return', label: 'Smart Return', icon: ShieldCheck },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function DashboardLayout() {
  const { activeTab, setActiveTab, setViewMode, timer, activeTask } = useRefocus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeLabel = NAV_ITEMS.find((i) => i.id === activeTab)?.label || 'Overview';

  const handleNavClick = (tab: DashboardTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const renderView = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewView />;
      case 'goals':
        return <GoalsView />;
      case 'focus':
        return <FocusRoomView />;
      case 'smart-return':
        return <SmartReturnView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'settings':
        return <SettingsView />;
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div>
        <button
          type="button"
          onClick={() => setViewMode('landing')}
          className="font-display text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-85"
        >
          REFOCUS
        </button>

        <nav className="mt-8 space-y-1" aria-label="Dashboard navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`flex w-full items-center gap-3 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600/20 to-violet-600/15 text-white border border-blue-500/25'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-white/10 pt-4">
        {activeTask && (
          <button
            type="button"
            onClick={() => handleNavClick('focus')}
            className="w-full rounded-xl border border-white/10 bg-[#060B18] p-3 text-left transition-colors hover:border-blue-500/30"
          >
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{timer.isRunning ? 'Focus Running' : 'Saved Timer'}</span>
              <span className="font-mono tabular-nums text-blue-300">
                {formatClock(timer.remainingSeconds)}
              </span>
            </div>
            <div className="mt-1 truncate text-xs font-medium text-white">
              {activeTask.subject} — {activeTask.title}
            </div>
          </button>
        )}

        <button
          type="button"
          onClick={() => setViewMode('landing')}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
        >
          <Home className="h-3.5 w-3.5" />
          Back to Landing Page
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#060B18] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#080F21] lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 border-r border-white/10 bg-[#080F21]">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-3 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Viewport */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/10 bg-[#060B18]/90 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:bg-white/5 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">REFOCUS</span>
              <span className="text-slate-600" aria-hidden="true">/</span>
              <span className="font-medium text-white">{activeLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {activeTab !== 'focus' && (
              <button
                type="button"
                onClick={() => setActiveTab('focus')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
              >
                <Clock className="h-3.5 w-3.5 text-blue-400" />
                <span className="font-mono tabular-nums">{formatClock(timer.remainingSeconds)}</span>
                <span className="hidden sm:inline text-slate-400">· Focus Room</span>
              </button>
            )}
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
}
