import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { X, ArrowLeft } from 'lucide-react';
import { GoToGLogoIcon } from '@/components/icons/GoToGLogoIcon';
import { useDataCustomization } from '@/context/DataCustomizationContext';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

const ALL_RESOURCES = ['Inbox', 'Shared Voicemail Box', 'Ring Group', 'Call Queue', 'Meetings'];

export default function ResourceDetail() {
  const { resourceName: encodedResourceName } = useParams<{ resourceName: string }>();
  const resourceName = decodeURIComponent(encodedResourceName || '');
  const navigate = useNavigate();
  const { draftConfig, setDraftConfig } = useDataCustomization();

  const config = draftConfig.resourceConfig[resourceName];

  const handleRangeChange = (rangeKey: 'userRange' | 'channelRange', bound: 'min' | 'max', value: string) => {
    const num = parseInt(value, 10);
    if (!isNaN(num) && num >= 0) {
      setDraftConfig(prev => {
        const resourceConf = prev.resourceConfig[resourceName] || {};
        const range = resourceConf[rangeKey] || { min: 0, max: 0 };
        return {
          ...prev,
          resourceConfig: {
            ...prev.resourceConfig,
            [resourceName]: {
              ...resourceConf,
              [rangeKey]: { ...range, [bound]: num }
            }
          }
        };
      });
    }
  };

  const handleInboxRangeChange = (key: 'min' | 'max', value: string) => {
    const num = parseInt(value, 10);
    if (!isNaN(num) && num >= 0) {
      setDraftConfig(prev => ({
        ...prev,
        resourceConfig: {
          ...prev.resourceConfig,
          [resourceName]: { ...prev.resourceConfig[resourceName], [key]: num }
        }
      }));
    }
  };

  const renderContent = () => {
    if (!config) {
      return <p>Details for {resourceName} will be displayed here.</p>;
    }

    return (
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold mb-4">Account Setup</h2>
          <div className="space-y-4">
            <Label className="flex items-center gap-2 text-gray-600">
              <Checkbox checked={true} disabled />
              Enable resource for account
            </Label>
            {resourceName === 'Inbox' && (
              <>
                <div className="pl-6 mt-2 space-y-2 text-sm">
                  <Label className="text-xs text-gray-500">Number of inboxes to create</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      className="w-20 h-8"
                      placeholder="Min"
                      value={config.min || ''}
                      onChange={(e) => handleInboxRangeChange('min', e.target.value)}
                    />
                    <span>-</span>
                    <Input
                      type="number"
                      className="w-20 h-8"
                      placeholder="Max"
                      value={config.max || ''}
                      onChange={(e) => handleInboxRangeChange('max', e.target.value)}
                    />
                  </div>
                </div>
                <div className="pl-6 mt-2 space-y-2 text-sm">
                  <Label className="text-xs text-gray-500">Users assigned per inbox</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      className="w-20 h-8"
                      placeholder="Min"
                      value={config.userRange?.min || ''}
                      onChange={(e) => handleRangeChange('userRange', 'min', e.target.value)}
                    />
                    <span>-</span>
                    <Input
                      type="number"
                      className="w-20 h-8"
                      placeholder="Max"
                      value={config.userRange?.max || ''}
                      onChange={(e) => handleRangeChange('userRange', 'max', e.target.value)}
                    />
                  </div>
                </div>
                <div className="pl-6 mt-2 space-y-2 text-sm">
                  <Label className="text-xs text-gray-500">Channels assigned per inbox</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      className="w-20 h-8"
                      placeholder="Min"
                      value={config.channelRange?.min || ''}
                      onChange={(e) => handleRangeChange('channelRange', 'min', e.target.value)}
                    />
                    <span>-</span>
                    <Input
                      type="number"
                      className="w-20 h-8"
                      placeholder="Max"
                      value={config.channelRange?.max || ''}
                      onChange={(e) => handleRangeChange('channelRange', 'max', e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-4">Selected User Configuration</h2>
          <div className="space-y-4">
            <Label className="flex items-center gap-2">
              <Checkbox
                checked={config.userConfig}
                onCheckedChange={(checked) => setDraftConfig(prev => ({
                  ...prev,
                  resourceConfig: {
                    ...prev.resourceConfig,
                    [resourceName]: { ...prev.resourceConfig[resourceName], userConfig: Boolean(checked) }
                  }
                }))}
              />
              Configure for selected user
            </Label>
          </div>
        </section>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/75 flex items-center justify-center">
      <div className="bg-white w-full h-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-100">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <GoToGLogoIcon className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">{resourceName || 'Details'}</h1>
              <p className="text-sm text-gray-500">Resource Details</p>
            </div>
          </div>
          <button onClick={() => navigate("/goto-workspace")} className="p-2 rounded-full hover:bg-gray-100">
            <X className="w-6 h-6" />
          </button>
        </header>

        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <aside className="w-64 border-r border-gray-200 flex-shrink-0 overflow-y-auto">
            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2">Resources</h2>
              <nav className="flex flex-col gap-1">
                {ALL_RESOURCES.map(item => (
                  <Link
                    key={item}
                    to={`/goto-workspace/resource-detail/${encodeURIComponent(item)}`}
                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                      resourceName === item ? 'bg-gray-100 text-black' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {item}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-8">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}