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
      name,
      email: user.emailAddresses[0]?.emailAddress || "",
      imageUrl: user.imageUrl || undefined,
    }).catch(console.error);
  }, [isLoaded, user, upsertUser]);

  return null;
}