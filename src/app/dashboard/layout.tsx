'use client';

import React from 'react';
import { Sidebar } from '@/components/shell/Sidebar';
import { TopBar } from '@/components/shell/TopBar';
import { CommandPalette } from '@/components/shell/CommandPalette';
import { PortfolioTour } from '@/components/shell/PortfolioTour';
import { DashboardProvider, useDashboardContext } from '@/lib/context/DashboardContext';

function DashboardInnerLayout({ children }: { children: React.ReactNode }) {
  const {
    selectedAcNumber,
    setSelectedAcNumber,
    isTourOpen,
    setIsTourOpen,
    isPaletteOpen,
    setIsPaletteOpen,
  } = useDashboardContext();

  return (
    <div className="flex h-screen bg-[#070B12] text-slate-100 overflow-hidden">
      {/* Left 16-Item Navigation Sidebar */}
      <Sidebar />

      {/* Main Workstation Workspace */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar
          selectedAcNumber={selectedAcNumber}
          onSelectAcNumber={setSelectedAcNumber}
          onOpenCommandPalette={() => setIsPaletteOpen(true)}
          onOpenTour={() => setIsTourOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#070B12] scrollbar-thin">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>

      {/* Global Modals */}
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSelectAc={setSelectedAcNumber}
      />

      <PortfolioTour
        isOpen={isTourOpen}
        onClose={() => setIsTourOpen(false)}
      />
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardProvider>
      <DashboardInnerLayout>{children}</DashboardInnerLayout>
    </DashboardProvider>
  );
}
