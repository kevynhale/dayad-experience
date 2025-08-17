import React from 'react';
import { SaveChangesFooter } from '@/components/workspace/SaveChangesFooter';
import { NavigationGuard } from '@/components/workspace/NavigationGuard';
import { container, card, heading1, sectionSpacing } from '@/styles/astroBloomClasses';

function DataCustomization() {
  return (
    <div className={container}>
      <div className={card}>
        <h1 className={heading1}>Data Customization Page</h1>
        <p className="mt-4">Customize your demo data and see changes reflected across the workspace.</p>
      </div>
    </div>
  );
}

export default DataCustomization;