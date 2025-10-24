"use client";
import { useUserStore } from "@store/userStore";

export default function Dashboard() {
  const { user, loading } = useUserStore();

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>Please log in</p>;

  return (
    <div className="p-4">
      <h1>Welcome, {user.email}</h1>
      {/* Render rewards, streaks, etc. */}
    </div>
  );
}
