import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AdminTertiaryMenu } from '@/components/workspace/AdminTertiaryMenu';
import Apis from './admin/Apis';
import Users from './admin/Users';
import UserDetail from './admin/UserDetail';
import { container, card, heading1, sectionSpacing } from '@/styles/astroBloomClasses';

const AdminLayout = () => (
  <div className="flex h-full min-h-0">
    <AdminTertiaryMenu />
    <div className="flex-1 min-w-0 h-full bg-white dark:bg-gray-900">
      <Outlet />
    </div>
  </div>
);

export default function Admin() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={
          <div className={container}>
            <div className={card}>
              <h1 className={heading1}>Admin</h1>
              <p className="mt-4">Manage API settings, users, and workspace administration here.</p>
            </div>
          </div>
        } />
        <Route path="apis" element={<Apis />} />
        <Route path="users" element={<Users />} />
        <Route path="users/:userId" element={<UserDetail />} />
      </Route>
    </Routes>
  );
}