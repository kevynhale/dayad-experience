import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { DemosTertiaryMenu } from '@/components/workspace/DemosTertiaryMenu';
import DataCustomization from './demos/DataCustomization';

const DemosLayout = () => (
  <div className="flex h-full min-h-0">
    <DemosTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white dark:bg-gray-900">
      <Outlet />
    </div>
  </div>
);

export default function Demos() {
  return (
    <Routes>
      <Route element={<DemosLayout />}>
        <Route index element={<Navigate to="data-customization" replace />} />
        <Route path="data-customization" element={<DataCustomization />} />
      </Route>
    </Routes>
  );
}