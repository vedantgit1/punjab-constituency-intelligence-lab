'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface DashboardContextType {
  selectedAcNumber: number;
  setSelectedAcNumber: (ac: number) => void;
  openTour: () => void;
  openCommandPalette: () => void;
  isTourOpen: boolean;
  setIsTourOpen: (open: boolean) => void;
  isPaletteOpen: boolean;
  setIsPaletteOpen: (open: boolean) => void;
}

const DashboardContext = createContext<DashboardContextType>({
  selectedAcNumber: 18,
  setSelectedAcNumber: () => {},
  openTour: () => {},
  openCommandPalette: () => {},
  isTourOpen: false,
  setIsTourOpen: () => {},
  isPaletteOpen: false,
  setIsPaletteOpen: () => {},
});

export const useDashboardContext = () => useContext(DashboardContext);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedAcNumber, setSelectedAcNumber] = useState<number>(18);
  const [isPaletteOpen, setIsPaletteOpen] = useState<boolean>(false);
  const [isTourOpen, setIsTourOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        selectedAcNumber,
        setSelectedAcNumber,
        openTour: () => setIsTourOpen(true),
        openCommandPalette: () => setIsPaletteOpen(true),
        isTourOpen,
        setIsTourOpen,
        isPaletteOpen,
        setIsPaletteOpen,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};
