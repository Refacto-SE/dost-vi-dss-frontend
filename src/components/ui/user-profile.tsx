"use client";

import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "./avatar";
import { cn } from "@/lib/utils";

interface UserProfileProps {
  name?: string;
  avatarUrl?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  fallbackClassName?: string;
}

export function UserProfile({
  name,
  avatarUrl,
  size = "md",
  className,
  fallbackClassName,
}: UserProfileProps) {
  const getInitials = (fullName: string | undefined) => {
    if (!fullName || fullName.trim() === "") {
      return "U"; // Default to "U" for User if no name provided
    }
    const names = fullName.trim().split(" ");
    if (names.length >= 2) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return fullName.substring(0, 2).toUpperCase();
  };

  const initials = getInitials(name);
  const displayName = name || "User";

  const sizeClasses = {
    sm: "h-7 w-7 text-sm",
    md: "h-8 w-8 text-sm",
    lg: "h-10 w-10 text-base",
  };

  const sizeClass = sizeClasses[size];

  return (
    <Avatar className={cn(sizeClass, className)}>
      {avatarUrl && <AvatarImage src={avatarUrl} alt={displayName} />}
      <AvatarFallback
        className={cn(
          "bg-blue-700 text-white font-semibold",
          fallbackClassName
        )}
      >
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
