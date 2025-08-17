import React from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { PresenceIndicator } from '@/components/PresenceIndicator';
import { Presence } from '@/data/initialModel';
import { cn } from '@/lib/utils';

type AvatarProps = React.ComponentProps<typeof Avatar>;

interface AvatarWithPresenceProps extends AvatarProps {
  src?: string;
  fallback: React.ReactNode;
  presence?: Presence;
  alt?: string;
}

export const AvatarWithPresence = React.forwardRef<
  HTMLDivElement,
  AvatarWithPresenceProps
>(({ src, fallback, presence, alt, className, ...props }, ref) => {
  return (
    <div className={cn("relative inline-block", className)} ref={ref} {...props}>
      <Avatar>
        <AvatarImage src={src} alt={alt} />
        <AvatarFallback>{fallback}</AvatarFallback>
      </Avatar>
      {presence && (
        <PresenceIndicator
          presence={presence}
          className="absolute bottom-0 right-0"
        />
      )}
    </div>
  );
});
AvatarWithPresence.displayName = 'AvatarWithPresence';