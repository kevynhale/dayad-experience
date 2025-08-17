import React from 'react';
import { CustomizationConfig, ALL_ROLES } from '@/context/DataCustomizationContext';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

type RoleCustomizationProps = {
  config: CustomizationConfig;
  onChange: (newConfig: CustomizationConfig) => void;
};

export function RoleCustomization({ config, onChange }: RoleCustomizationProps) {
  const handleRoleToggle = (roleName: string) => {
    const newSelectedRoles = config.selectedRoles.includes(roleName)
      ? config.selectedRoles.filter(r => r !== roleName)
      : [...config.selectedRoles, roleName];
    onChange({ ...config, selectedRoles: newSelectedRoles });
  };

  return (
    <section>
      <h2 className="text-xl font-semibold mb-3">Role Customization</h2>
      <div className="p-4 border border-gray-200 rounded-lg">
        <p className="text-sm text-gray-600 mb-4">Select which user roles to include in the generated demo data.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {ALL_ROLES.map(roleName => (
            <div key={roleName} className="flex items-center space-x-2">
              <Checkbox
                id={`role-${roleName}`}
                checked={config.selectedRoles.includes(roleName)}
                onCheckedChange={() => handleRoleToggle(roleName)}
              />
              <Label htmlFor={`role-${roleName}`}>{roleName}</Label>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}