"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useRouter } from "next/navigation";

export default function UserList() {
  const { user } = useUser();
  const router = useRouter();
  const [search, setSearch] = useState("");

  // Fetch users except current user
  const users = useQuery(api.users.getUsersExceptMe, {
    currentUserId: user?.id || "",
  });

  // Correct mutation usage
  const createConversationMutation = useMutation(
    api.conversation.createConversation
  );

  if (!users) {
    return <div className="mt-6 text-gray-500">Loading users...</div>;
  }

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleUserClick = async (otherUserId: string) => {
    if (!user) return;

    const conversationId = await createConversationMutation({
      user1: user.id,
      user2: otherUserId,
    });

    router.push(`/chat/${conversationId}`);
  };

  return (
    <div className="mt-8 w-full max-w-md">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">
        All Users
      </h2>

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* User List */}
      {filteredUsers.length === 0 ? (
        <p className="text-sm text-gray-500">No users found.</p>
      ) : (
        filteredUsers.map((u) => (
          <div
            key={u._id}
            onClick={() => handleUserClick(u.clerkId)}
            className="flex items-center justify-between p-3 mb-2 bg-white border rounded-xl cursor-pointer hover:bg-gray-50 transition"
          >
            <div className="flex items-center gap-3">
              <img
                src={u.imageUrl}
                alt={u.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-gray-900">{u.name}</p>
                <p className="text-xs text-gray-500">{u.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <div
                className={`w-2 h-2 rounded-full ${
                  u.isOnline ? "bg-green-500" : "bg-gray-400"
                }`}
              />
              <span className="text-xs text-gray-500">
                {u.isOnline ? "Online" : "Offline"}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}