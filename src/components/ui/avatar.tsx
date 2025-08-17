"use client"

import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"

import { cn } from "@/lib/utils"
import { Presence } from "@/data/initialModel"
import { PresenceIndicator } from "@/components/PresenceIndicator"

const Avatar = React.forwardRef<
  // This is a bit of a hack to make the presence prop work with the Avatar component
  // The root element is now a div, but we still want to pass the ref to the AvatarPrimitive.Root
  // This is not ideal, but it works for now.
  any,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> & { presence?: Presence }
>(({ className, presence, ...props }, ref) => (
  <div className={cn("relative inline-block", className)}>
    <AvatarPrimitive.Root
      ref={ref}
      className={cn(
        "relative flex h-full w-full shrink-0 overflow-hidden rounded-full"
      )}
      {...props}
    />
    {presence && (
      <div className="absolute bottom-0 right-0">
        <PresenceIndicator presence={presence} />
      </div>
    )}
  </div>
))
Avatar.displayName = "Avatar"

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Image>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn("aspect-square h-full w-full", className)}
    {...props}
  />
))
AvatarImage.displayName = AvatarPrimitive.Image.displayName

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive.Fallback>,
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Fallback
    ref={ref}
    className={cn(
      "flex h-full w-full items-center justify-center rounded-full bg-muted",
      className
    )}
    {...props}
  />
))
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName

export { Avatar, AvatarImage, AvatarFallback }