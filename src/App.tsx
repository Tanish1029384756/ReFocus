import React from 'react';
import { DashboardLayout } from './components/DashboardLayout';
import { LandingPage } from './components/LandingPage';
import { SmartReturnModal } from './components/SmartReturnModal';
import { RefocusProvider, useRefocus } from './context/RefocusContext';

function RefocusShell() {
  const { viewMode } = useRefocus();

  return (
    <>
      {viewMode === 'landing' ? <LandingPage /> : <DashboardLayout />}
      <SmartReturnModal />
    </>
  );
}

export default function App() {
  return (
    <RefocusProvider>
      <RefocusShell />
    </RefocusProvider>
  );
}
