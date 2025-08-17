import React from "react";

type WorkspaceUserAvatarProps = {
  firstName: string;
  lastName: string;
  avatar?: string;
  size?: number;
  className?: string;
};

function getInitials(firstName: string, lastName: string) {
  const first = firstName?.[0] || "";
  const last = lastName?.[0] || "";
  return (first + last).toUpperCase();
}

export function WorkspaceUserAvatar({ firstName, lastName, avatar, size = 32, className = "" }: WorkspaceUserAvatarProps) {
  const initials = getInitials(firstName, lastName);

  return avatar ? (
    <img
      src={avatar}
      alt={`${firstName} ${lastName}`}
      className={`rounded-full object-cover ${className}`}
      style={{ width: size, height: size }}
    />
  ) : (
    <span
      className={`flex items-center justify-center rounded-full bg-gray-200 text-gray-700 font-bold ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.5,
        fontFamily: "sans-serif",
        userSelect: "none",
      }}
      aria-label={initials}
    >
      {initials}
    </span>
  );
}