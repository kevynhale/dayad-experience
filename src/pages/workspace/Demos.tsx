import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { DemosTertiaryMenu } from '@/components/workspace/DemosTertiaryMenu';
import DataCustomization from './demos/DataCustomization';
import { container, card, heading1, sectionSpacing } from '@/styles/astroBloomClasses';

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
        <Route index element={
          <div className={container}>
            <div className={card}>
              <h1 className={heading1}>Demos</h1>
              <p className="mt-4">Explore interactive data customization and demo features here.</p>
            </div>
          </div>
        } />
        <Route path="data-customization" element={<DataCustomization />} />
      </Route>
    </Routes>
  );
}