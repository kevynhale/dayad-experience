import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ProjectsTertiaryMenu } from '@/components/workspace/ProjectsTertiaryMenu';
import PrototypeReplay from './projects/PrototypeReplay';
import Initiatives from './projects/Initiatives';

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
        <Route index element={<Navigate to="prototype-replay" replace />} />
        <Route path="prototype-replay" element={<PrototypeReplay />} />
        <Route path="initiatives" element={<Initiatives />} />
      </Route>
    </Routes>
  );
}