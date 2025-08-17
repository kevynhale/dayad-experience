import React, { useState, useMemo, useRef } from 'react';
import { X } from 'lucide-react';
import { Outlet, useNavigate, Routes, Route, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GoToGLogoIcon } from '@/components/icons/GoToGLogoIcon';
import { AiSetupStep } from '@/components/workspace/AiSetupStep';
import { DataCustomizationStep } from '@/components/workspace/DataCustomizationStep';
import { PrototypeReplayStep } from '@/components/workspace/PrototypeReplayStep';
import { useDataCustomization } from '@/context/DataCustomizationContext';
import { showSuccess } from '@/utils/toast';
import CreatePrototypeWizard from './CreatePrototypeWizard';
import LicenseDetail from './LicenseDetail';
import ResourceDetail from './ResourceDetail';
import RoleDetail from './RoleDetail';
import Prototypes from './Prototypes';

const STEPS = [
  { id: 'data', title: 'Data Customization' },
  { id: 'replay', title: 'Prototype & Replay' },
  { id: 'ai', title: 'AI Setup' },
];

export const REGIONS = [
  { value: 'en-US', label: 'United States (English)', lang: 'en', fakerLocale: 'en' },
  { value: 'es-ES', label: 'Spain (Spanish)', lang: 'es', fakerLocale: 'es' },
  { value: 'pt-BR', label: 'Brazil (Portuguese)', lang: 'pt', fakerLocale: 'pt_BR' },
  { value: 'fr-FR', label: 'France (French)', lang: 'fr', fakerLocale: 'fr' },
];

function WorkspaceMain() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isDirty, setIsDirty] = useState(false);
  const dataCustomizationStepRef = useRef<{ handleSave: () => void; handleDiscard: () => void }>(null);
  
  const handleSave = () => {
    if (STEPS[currentStep].id === 'data' && dataCustomizationStepRef.current) {
      dataCustomizationStepRef.current.handleSave();
    }
    setIsDirty(false);
    showSuccess("Settings saved and data regenerated!");
  };

  const handleDiscard = () => {
    if (STEPS[currentStep].id === 'data' && dataCustomizationStepRef.current) {
      dataCustomizationStepRef.current.handleDiscard();
    }
    setIsDirty(false);
  };

  const renderStepContent = () => {
    switch (STEPS[currentStep].id) {
      case 'ai':
        return <AiSetupStep />;
      case 'data':
        return <DataCustomizationStep ref={dataCustomizationStepRef} onDirtyChange={setIsDirty} />;
      case 'replay':
        return <PrototypeReplayStep />;
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/75 flex items-center justify-center">
      <div className="bg-white w-full h-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl border border-gray-200 flex flex-col">
        <header className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <GoToGLogoIcon className="w-8 h-8" />
            <h1 className="text-2xl font-bold">Workspace Settings</h1>
          </div>
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>

        <nav className="flex items-center px-8 pt-6 border-b border-gray-200 flex-shrink-0">
          {STEPS.map((step, index) => (
            <button
              key={step.id}
              onClick={() => setCurrentStep(index)}
              className={`pb-3 px-1 mr-8 text-base font-medium border-b-2 ${
                currentStep === index
                  ? 'border-black text-black'
                  : 'border-transparent text-gray-500 hover:text-black'
              }`}
            >
              {step.title}
            </button>
          ))}
           <Link
            to="/goto-workspace/prototypes"
            className="pb-3 px-1 mr-8 text-base font-medium border-b-2 border-transparent text-gray-500 hover:text-black"
          >
            Prototypes
          </Link>
        </nav>

        <main className="flex-1 overflow-y-auto">
          {renderStepContent()}
        </main>

        {isDirty && (
          <footer className="flex items-center justify-end p-6 border-t border-gray-200 flex-shrink-0 h-[89px]">
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={handleDiscard}>Discard</Button>
              <Button onClick={handleSave}>Save Changes</Button>
            </div>
          </footer>
        )}
      </div>
      <Outlet />
    </div>
  );
}

export default function GoToWorkspace() {
  return (
    <Routes>
      <Route path="/" element={<WorkspaceMain />}>
        <Route path="license-detail/:licenseName" element={<LicenseDetail />} />
        <Route path="resource-detail/:resourceName" element={<ResourceDetail />} />
        <Route path="role-detail/:roleName" element={<RoleDetail />} />
      </Route>
      <Route path="create-prototype" element={<CreatePrototypeWizard />} />
      <Route path="prototypes" element={<Prototypes />} />
    </Routes>
  );
}