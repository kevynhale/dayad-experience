import React from 'react';

export const PhoneNavIcon = ({ selected }: { selected: boolean }) => {
  if (selected) {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.5 20.5C16.5 21.3284 15.8284 22 15 22H9C8.17157 22 7.5 21.3284 7.5 20.5V19.5H16.5V20.5Z" fill="#1b8756"/>
        <path d="M19.5 16.5V19.5H4.5V16.5C4.5 15.6716 5.17157 15 6 15H18C18.8284 15 19.5 15.6716 19.5 16.5Z" fill="#1b8756"/>
        <path d="M18 2H6C5.17157 2 4.5 2.67157 4.5 3.5V15H19.5V3.5C19.5 2.67157 18.8284 2 18 2Z" fill="#1b8756"/>
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.5 20.5C16.5 21.3284 15.8284 22 15 22H9C8.17157 22 7.5 21.3284 7.5 20.5V19.5H16.5V20.5Z" stroke="white" strokeWidth="1.5"/>
      <path d="M19.5 16.5V19.5H4.5V16.5C4.5 15.6716 5.17157 15 6 15H18C18.8284 15 19.5 15.6716 19.5 16.5Z" stroke="white" strokeWidth="1.5"/>
      <path d="M18 2H6C5.17157 2 4.5 2.67157 4.5 3.5V15H19.5V3.5C19.5 2.67157 18.8284 2 18 2Z" stroke="white" strokeWidth="1.5"/>
    </svg>
  );
};