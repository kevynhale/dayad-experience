import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ProjectsTertiaryMenu } from '@/components/workspace/ProjectsTertiaryMenu';
import PrototypeReplay from './projects/PrototypeReplay';
import { container, card, heading1, sectionSpacing } from '@/styles/astroBloomClasses';

const ProjectsLayout = () => (
  <div className="flex h-full min-h-0">
    <ProjectsTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white dark:bg-gray-900">
      <Outlet />
    </div>
  </div>
);

export default function Projects() {
  return (
    <Routes>
      <Route element={<ProjectsLayout />}>
        <Route index element={
          <div className={container}>
            <div className={card}>
              <h1 className={heading1}>Projects</h1>
              <p className="mt-4">Manage and test your workspace prototypes and projects here.</p>
            </div>
          </div>
        } />
        <Route path="prototype-replay" element={<PrototypeReplay />} />
      </Route>
    </Routes>
  );
}