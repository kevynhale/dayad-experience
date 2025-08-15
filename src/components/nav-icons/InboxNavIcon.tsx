import React from 'react';

export const InboxNavIcon = ({ selected }: { selected: boolean }) => {
  if (selected) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 8.25V18.75C3 19.9926 4.00736 21 5.25 21H18.75C19.9926 21 21 19.9926 21 18.75V8.25L12 14.25L3 8.25Z" fill="#1b8756"/>
        <path d="M3.75 4.5H20.25L12 10.5L3.75 4.5Z" fill="#1b8756"/>
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 8.25V18.75C3 19.9926 4.00736 21 5.25 21H18.75C19.9926 21 21 19.9926 21 18.75V8.25M3 8.25L12 14.25L21 8.25M3 8.25H21" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M3.75 4.5H20.25L12 10.5L3.75 4.5Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
};