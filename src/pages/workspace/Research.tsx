import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ResearchTertiaryMenu } from '@/components/workspace/ResearchTertiaryMenu';
import UsabilityTests from './research/UsabilityTests';
import Testers from './research/Testers';
import TesterCohorts from './research/TesterCohorts';

const ResearchLayout = () => (
  <div className="flex h-full min-h-0">
    <ResearchTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white dark:bg-gray-900">
      <Outlet />
    </div>
  </div>
);

export default function Research() {
  return (
    <Routes>
      <Route element={<ResearchLayout />}>
        <Route index element={<Navigate to="usability-tests" replace />} />
        <Route path="usability-tests" element={<UsabilityTests />} />
        <Route path="testers" element={<Testers />} />
        <Route path="tester-cohorts" element={<TesterCohorts />} />
      </Route>
    </Routes>
  );
}