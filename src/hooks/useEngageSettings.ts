import { useContext } from 'react';
import { EngageSettingsContext } from '@/context/EngageSettingsContext';

export function useEngageSettings() {
  const context = useContext(EngageSettingsContext);
  if (!context) {
    throw new Error('useEngageSettings must be used within an EngageSettingsProvider');
  }
  return context;
}