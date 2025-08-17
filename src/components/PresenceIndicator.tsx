import React from 'react';
import { Presence } from '@/data/initialModel';
import { Clock, MinusCircle, Check } from 'lucide-react';

type PresenceIndicatorProps = {
  presence?: Presence;
  size?: number;
};

export function PresenceIndicator({ presence, size = 8 }: PresenceIndicatorProps) {
  if (!presence) {
    return null;
  }

  const baseStyle: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1.5px solid white',
    boxSizing: 'content-box',
  };

  const iconSize = Math.floor(size * 0.8);

  switch (presence) {
    case 'Available':
      return <div style={{ ...baseStyle, backgroundColor: '#1b8756' }} />;
    case 'Busy':
      return <div style={{ ...baseStyle, backgroundColor: '#d33a61' }} />;
    case 'Do not disturb':
      return (
        <div style={{ ...baseStyle, backgroundColor: '#d33a61' }}>
          <MinusCircle style={{ width: iconSize, height: iconSize, color: 'white' }} />
        </div>
      );
    case 'Appear offline':
      return <div style={{ ...baseStyle, backgroundColor: '#9ca3af', border: '1.5px solid #e5e7eb' }} />;
    default:
      return null;
  }
}