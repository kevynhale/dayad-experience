import React from "react";
// ...rest of imports...

export type Message = {
  id: string;
  text: string;
  timestamp: Date;
  sender: 'contact' | 'user' | 'system';
  userName?: string;
  userAvatar?: string;
  type: 'incoming' | 'outgoing' | 'internal_note' | 'automated' | 'system_close';
  attachment?: {
    type: 'image';
    url: string;
    fileName: string;
    size: number;
  };
};

// ...rest of file unchanged...