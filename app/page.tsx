"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { UserSync } from "@/components/UserSync";
import UserList from "@/components/UserList";

export default function HomePage() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) return null;
  if (!user) return <div className="p-10">Please sign in</div>;

  return (
    <>
      <UserSync />

      <div className="h-screen flex bg-gray-100">

        {/* LEFT SIDEBAR */}
        <div className="w-80 bg-white border-r flex flex-col">

          {/* App Header */}
          <div className="p-5 border-b">
            <h1 className="text-xl font-bold text-gray-800">
              ChatApp
            </h1>
          </div>

          {/* Profile Section */}
          <div className="p-4 border-b flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={user.imageUrl}
                alt={user.fullName || ""}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {user.fullName}
                </p>
                <p className="text-xs text-gray-500 truncate w-32">
                  {user.primaryEmailAddress?.emailAddress}
                </p>
              </div>
            </div>

            <UserButton afterSignOutUrl="/sign-in" />
          </div>

          {/* User List */}
          <div className="flex-1 overflow-y-auto">
            <UserList />
          </div>

        </div>

        {/* RIGHT CHAT AREA */}
        <div className="flex-1 flex items-center justify-center text-gray-400 text-lg">
          Select a user to start chatting 💬
        </div>

      </div>
    </>
  );
}