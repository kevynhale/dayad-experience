import React from 'react';

export const ContactCenterNavIcon = ({ selected }: { selected: boolean }) => {
  if (selected) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 10V14C3 18.9706 7.02944 23 12 23C16.9706 23 21 18.9706 21 14V10" fill="#1b8756"/>
        <path d="M12 13C14.2091 13 16 11.2091 16 9C16 6.79086 14.2091 5 12 5C9.79086 5 8 6.79086 8 9C8 11.2091 9.79086 13 12 13Z" fill="#1b8756"/>
        <path d="M18 9H19C20.1046 9 21 8.10457 21 7V4C21 2.89543 20.1046 2 19 2H5C3.89543 2 3 2.89543 3 4V7C3 8.10457 3.89543 9 5 9H6" fill="#1b8756"/>
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 10V14C3 18.9706 7.02944 23 12 23C16.9706 23 21 18.9706 21 14V10" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M12 13C14.2091 13 16 11.2091 16 9C16 6.79086 14.2091 5 12 5C9.79086 5 8 6.79086 8 9C8 11.2091 9.79086 13 12 13Z" stroke="white" strokeWidth="1.5"/>
      <path d="M18 9H19C20.1046 9 21 8.10457 21 7V4C21 2.89543 20.1046 2 19 2H5C3.89543 2 3 2.89543 3 4V7C3 8.10457 3.89543 9 5 9H6" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
};