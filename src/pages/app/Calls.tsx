import React from "react";
import { PhoneStandardLayout } from "@/components/PhoneStandardLayout";
import { CallList } from "@/components/CallList";

export default function Calls() {
  return (
    <PhoneStandardLayout
      left={<div />} // Left nav (not implemented here)
      middle={<CallList />}
      right={
        <div className="flex flex-col items-center justify-center h-full text-gray-400">
          <svg width="48" height="48" fill="none" viewBox="0 0 48 48" className="mb-4">
            <path d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4 4 12.954 4 24s8.954 20 20 20Z" fill="#F3F4F6"/>
            <path d="M24 32v-8m0 0v-4m0 4h4m-4 0h-4" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div className="text-lg font-semibold mb-2">Nothing selected</div>
          <div className="text-base text-gray-500">Select a call from the list for more options.</div>
        </div>
      }
    />
  );
}