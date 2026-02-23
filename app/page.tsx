"use client";

import { UserButton } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { UserSync } from "@/components/UserSync";

export default function HomePage() {
  const currentUser = useQuery(api.users.getCurrentUser);

  return (
    <>
      <UserSync />
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mr-3">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">ChatApp</h1>
          </div>

          {currentUser ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3 p-4 bg-gray-50 rounded-xl">
                {currentUser.imageUrl && (
                  <img src={currentUser.imageUrl} alt={currentUser.name}
                    className="w-12 h-12 rounded-full object-cover" />
                )}
                <div className="text-left">
                  <p className="font-semibold text-gray-900">{currentUser.name}</p>
                  <p className="text-sm text-gray-500">{currentUser.email}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-xs text-green-600">Online</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500">✅ Auth working! Your profile is saved in Convex.</p>
              <div className="flex justify-center">
                <UserButton afterSignOutUrl="/sign-in" />
              </div>
            </div>
          ) : (
            <div className="animate-pulse">
              <div className="h-12 bg-gray-200 rounded-xl mb-3" />
              <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto" />
            </div>
          )}
        </div>
      </div>
    </>
  );
}