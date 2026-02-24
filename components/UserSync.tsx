"use client";

import { useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export function UserSync() {
  const { user, isLoaded } = useUser();
  const upsertUser = useMutation(api.users.upsertUser);

  useEffect(() => {
    if (!isLoaded || !user) return;

    const name =
      user.fullName ||
      `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
      user.emailAddresses[0]?.emailAddress ||
      "Anonymous";
  
  upsertUser({
  clerkId: user.id,
  name: user.fullName || "",
  email: user.primaryEmailAddress?.emailAddress || "",
  imageUrl: user.imageUrl || "",
  isOnline: true,
  lastSeen: Date.now(),
})
  });
  return null;
}