import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AdminTertiaryMenu } from '@/components/workspace/AdminTertiaryMenu';
import IntegrationsAndApis from './admin/IntegrationsAndApis';
import Users from './admin/Users';
import UserDetail from './admin/UserDetail';
import IntegrationDetail from './admin/IntegrationDetail';
import ApiDetail from './admin/ApiDetail';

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
        <Route index element={<Navigate to="users" replace />} />
        <Route path="integrations" element={<IntegrationsAndApis />} />
        <Route path="integrations/:integrationId" element={<IntegrationDetail />} />
        <Route path="apis/:apiId" element={<ApiDetail />} />
        <Route path="users" element={<Users />} />
        <Route path="users/:userId" element={<UserDetail />} />
      </Route>
    </Routes>
  );
}