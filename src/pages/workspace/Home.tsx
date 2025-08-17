import React from 'react';
import { heading1, bodyText, container, card, sectionSpacing } from '@/styles/astroBloomClasses';

export default function Home() {
  return (
    <div className={`${container}`}>
      <div className={`${card} ${sectionSpacing}`}>
        <h1 className={heading1}>AstroBloom Workspace Home</h1>
        <p className={bodyText + " mt-4"}>Welcome to your workspace. Content for this section will be available soon.</p>
      </div>
    </div>
  );
}