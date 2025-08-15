import React from 'react';

export const MeetingsNavIcon = ({ selected }: { selected: boolean }) => {
  if (selected) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 6C4 4.89543 4.89543 4 6 4H14C15.1046 4 16 4.89543 16 6V18C16 19.1046 15.1046 20 14 20H6C4.89543 20 4 19.1046 4 18V6Z" fill="#1b8756"/>
        <path d="M16 8L20 6V18L16 16" fill="#1b8756"/>
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 6C4 4.89543 4.89543 4 6 4H14C15.1046 4 16 4.89543 16 6V18C16 19.1046 15.1046 20 14 20H6C4.89543 20 4 19.1046 4 18V6Z" stroke="white" strokeWidth="1.5"/>
      <path d="M16 8L20 6V18L16 16" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
};