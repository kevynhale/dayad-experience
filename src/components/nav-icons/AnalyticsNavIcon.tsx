import React from 'react';

export const AnalyticsNavIcon = ({ selected }: { selected: boolean }) => {
  if (selected) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 12V20C3 20.5523 3.44772 21 4 21H20C20.5523 21 21 20.5523 21 20V12" fill="#1b8756"/>
        <path d="M12 3L3 12H21L12 3Z" fill="#1b8756"/>
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 12V20C3 20.5523 3.44772 21 4 21H20C20.5523 21 21 20.5523 21 20V12" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M12 3L3 12H21L12 3Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
};