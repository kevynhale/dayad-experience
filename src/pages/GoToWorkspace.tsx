import React, { useState } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { WorkspaceTopBar } from '@/components/workspace/WorkspaceTopBar';
import { WorkspaceSideNav } from '@/components/workspace/WorkspaceSideNav';
import Home from './workspace/Home';
import Demos from './workspace/Demos';
import Projects from './workspace/Projects';
import Research from './workspace/Research';
import Training from './workspace/Training';
import Admin from './workspace/Admin';
import LicenseDetail from './LicenseDetail';
import ResourceDetail from './ResourceDetail';
import RoleDetail from './RoleDetail';
import CreatePrototypeWizard from './CreatePrototypeWizard';
import Prototypes from './Prototypes';
import { UserSettingsModal } from '@/components/workspace/UserSettingsModal';

export const REGIONS = [
  { value: 'en-US', label: 'United States (English)', lang: 'en', fakerLocale: 'en' },
  { value: 'es-ES', label: 'Spain (Spanish)', lang: 'es', fakerLocale: 'es' },
  { value: 'pt-BR', label: 'Brazil (Portuguese)', lang: 'pt', fakerLocale: 'pt_BR' },
  { value: 'fr-FR', label: 'France (French)', lang: 'fr', fakerLocale: 'fr' },
];

function WorkspaceLayout() {
  const [expanded, setExpanded] = useState(true);
  const [userSettingsOpen, setUserSettingsOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900 overflow-hidden">
      <WorkspaceTopBar onOpenUserSettings={() => setUserSettingsOpen(true)} />
      <div className="flex flex-1 min-h-0">
        <WorkspaceSideNav expanded={expanded} setExpanded={setExpanded} />
        <main className="flex-1 min-h-0 overflow-y-auto">
          <Outlet />
        </main>
      </div>
      <UserSettingsModal open={userSettingsOpen} onClose={() => setUserSettingsOpen(false)} />
    </div>
  );
}

export default function GoToWorkspace() {
  return (
    <Routes>
      <Route path="/" element={<WorkspaceLayout />}>
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<Home />} />
        <Route path="demos/*" element={<Demos />} />
        <Route path="projects/*" element={<Projects />} />
        <Route path="research/*" element={<Research />} />
        <Route path="training" element={<Training />} />
        <Route path="admin/*" element={<Admin />} />
      </Route>
      <Route path="create-prototype" element={<CreatePrototypeWizard />} />
      <Route path="prototypes" element={<Prototypes />} />
      <Route path="license-detail/:licenseName" element={<LicenseDetail />} />
      <Route path="resource-detail/:resourceName" element={<ResourceDetail />} />
      <Route path="role-detail/:roleName" element={<RoleDetail />} />
    </Routes>
  );
}