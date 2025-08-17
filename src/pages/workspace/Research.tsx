import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ResearchTertiaryMenu } from '@/components/workspace/ResearchTertiaryMenu';
import UsabilityTests from './research/UsabilityTests';
import Testers from './research/Testers';

const ResearchLayout = () => (
  <div className="flex h-full min-h-0">
    <ResearchTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white dark:bg-gray-900">
      <Outlet />
    </div>
  </div>
);

// Default landing page for /goto-workspace/research
function ResearchHome() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-2">Research</h1>
      <p className="text-gray-600 mt-2">
        Welcome to the Research section. Use the menu to view usability tests or testers.
      </p>
    </div>
  );
}

export default function Research() {
  return (
    <Routes>
      <Route element={<ResearchLayout />}>
        <Route index element={<ResearchHome />} />
        <Route path="usability-tests" element={<UsabilityTests />} />
        <Route path="testers" element={<Testers />} />
      </Route>
    </Routes>
  );
}