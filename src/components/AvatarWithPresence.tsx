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
  fallbackClassName?: string;
}

export const AvatarWithPresence = React.forwardRef<
  HTMLDivElement,
  AvatarWithPresenceProps
>(({ src, fallback, presence, alt, className, fallbackClassName, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("relative inline-block flex-shrink-0", className)} {...props}>
      <Avatar className="w-full h-full">
        <AvatarImage src={src} alt={alt} />
        <AvatarFallback className={cn(fallbackClassName)}>{fallback}</AvatarFallback>
      </Avatar>
      {presence && (
        <div className="absolute bottom-0 right-0 z-10">
          <PresenceIndicator presence={presence} />
        </div>
      )}
    </div>
  );
});
AvatarWithPresence.displayName = 'AvatarWithPresence';