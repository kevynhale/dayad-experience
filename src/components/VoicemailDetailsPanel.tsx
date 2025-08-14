import React from "react";

type Voicemail = {
  id: number;
  name: string;
  from: string;
  to: string;
  time: string;
  date: Date;
  duration: string;
  unread: boolean;
};

export function VoicemailDetailsPanel({
  voicemail,
  onClose,
}: {
  voicemail?: Voicemail | null;
  onClose?: () => void;
}) {
  // Unselected state
  if (!voicemail) {
    return (
      <div className="flex flex-col h-full w-full bg-white overflow-y-auto" style={{ minHeight: 0 }}>
        <div className="flex flex-col items-center justify-center flex-1 px-6 pt-16">
          {/* Voicemail icon */}
          <svg width="56" height="56" fill="none" viewBox="0 0 56 56" className="mb-6">
            <g>
              <rect width="56" height="56" rx="28" fill="#F3F4F6"/>
              <path d="M16 36a8 8 0 1 1 8-8h8a8 8 0 1 1 8 8H16z" stroke="#9CA3AF" strokeWidth="2"/>
            </g>
          </svg>
          <div className="text-lg font-semibold text-gray-900 mb-2">Nothing selected</div>
          <div className="text-base text-gray-500 text-center mb-12">Select a voicemail from the list for more options.</div>
          {/* Voicemail settings card */}
          <div className="w-full flex flex-col items-center mt-8">
            <div className="flex flex-col items-center">
              <svg width="32" height="32" fill="none" viewBox="0 0 24 24" className="mb-2">
                <g>
                  <path d="M6 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0zm8 0a4 4 0 1 1 8 0 4 4 0 1 1-8 0z" fill="#222" fillOpacity="0.08"/>
                  <path d="M6 12a4 4 0 1 1 8 0 4 4 0 1 1-8 0zm8 0a4 4 0 1 1 8 0 4 4 0 1 1-8 0z" stroke="#222" strokeWidth="1.5"/>
                </g>
              </svg>
              <div className="text-base font-semibold text-black mb-1">Voicemail settings</div>
              <div className="text-sm text-gray-500 text-center max-w-xs">
                Record a voicemail greeting and customize your voicemail mailbox settings
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If a voicemail is selected, you can add more details here (not shown in screenshot)
  return (
    <div className="flex flex-col h-full w-full bg-white overflow-y-auto" style={{ minHeight: 0 }}>
      {/* For now, just show a placeholder */}
      <div className="flex flex-col items-center justify-center flex-1 px-6 pt-16">
        <div className="text-lg font-semibold text-gray-900 mb-2">Voicemail details</div>
        <div className="text-base text-gray-500 text-center">Details for this voicemail will appear here.</div>
      </div>
    </div>
  );
}