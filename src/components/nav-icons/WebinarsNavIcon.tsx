import React from 'react';

export const WebinarsNavIcon = ({ selected }: { selected: boolean }) => {
  if (selected) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 12H2V14H4V12Z" fill="#1b8756"/>
        <path d="M22 12H20V14H22V12Z" fill="#1b8756"/>
        <path d="M18 12H16V14H18V12Z" fill="#1b8756"/>
        <path d="M8 12H6V14H8V12Z" fill="#1b8756"/>
        <path d="M11 2L4 9V17H20V9L13 2H11Z" fill="#1b8756"/>
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 12H2V14H4V12Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M22 12H20V14H22V12Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M18 12H16V14H18V12Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M8 12H6V14H8V12Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M11 2L4 9V17H20V9L13 2H11Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
};