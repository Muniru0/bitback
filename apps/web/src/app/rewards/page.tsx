"use client";

import { useState } from "react";
import { useUserStore } from "@store/userStore";
import { Button } from "@/components/ui/button";
import { SatsRain } from "@/components/animations/SatsRain";
import { apiClient } from "@lib/api";

export default function RewardClaimPage() {
  const { user, loading } = useUserStore();
  const [claiming, setClaiming] = useState(false);
  const [showRain, setShowRain] = useState(false);
  const [balance, setBalance] = useState<number | null>(null);

  //   const fetchRewardBalance = async () => {
  //     if (!user) return;
  //     const res = await fetch(`/api/rewards/balance?uid=${user.id}`);
  //     const data = await res.json();
  //     setBalance(data.balance);
  //   };

  //   const handleClaim = async () => {
  //     setClaiming(true);
  //     const res = await fetch("/api/rewards/claim", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ uid: user?.id }),
  //     });

  //     if (res.ok) {
  //       setShowRain(true);
  //       setTimeout(() => setShowRain(false), 3000);
  //       await fetchRewardBalance();
  //     } else {
  //       alert("Claim failed");
  //     }
  //     setClaiming(false);
  //   };

  const fetchRewardBalance = async () => {
    try {
      const data = await apiClient("/rewards/balance");
      console.log(data.balance)
      setBalance(data.balance);
    } catch (err) {
      console.error("Failed to fetch reward balance:", err);
    }
  };

  const handleClaim = async () => {
    setClaiming(true);
    try {
      const result = await apiClient("/rewards/claim", "POST");
      setShowRain(true);
      setTimeout(() => setShowRain(false), 3000);
      await fetchRewardBalance();
    } catch (err) {
      if (err instanceof Error) {
        alert("Claim failed: " + err.message);
      } else {
        alert("Claim failed with unknown error.");
      }
    } finally {
      setClaiming(false);
    }
  };
  if (loading) return <p>Loading session...</p>;
  if (!user) return <p>Please log in first.</p>;

  return (
    <div className="max-w-xl mx-auto mt-10 space-y-6">
      <h1 className="text-2xl font-bold">🎉 Claim Your Rewards</h1>
      <p className="text-lg">
        Current Reward Balance:{" "}
        <span className="font-bold">{balance ?? "..."}</span> sats
      </p>
      <Button onClick={handleClaim} disabled={claiming}>
        {claiming ? "Claiming..." : "Claim Sats"}
      </Button>

      {showRain && <SatsRain />}
    </div>
  );
}
