"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useUserStore } from "@store/userStore";
import { apiClient } from "@lib/api";

export default function QRPaymentPage() {
  const { user, session } = useUserStore();
  const [invoice, setInvoice] = useState<string | null>(null);
  const [paymentHash, setPaymentHash] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "pending" | "paid">("idle");

  const generateInvoice = async () => {
    setStatus("pending");
    try {
      const tx = await apiClient("/transactions", "POST", {
        userId: user?.id,
        type: "lightning",
        amount: 500, // sats
        memo: "Satsback test purchase",
        paymentHash: "fake123456", // mock hash for now
      });
      setInvoice(tx.invoice);
      setPaymentHash(tx.paymentHash);
    } catch (err) {
      alert("Invoice creation failed");
      setStatus("idle");
    }
  };

  useEffect(() => {
    if (!paymentHash || status !== "pending") return;

    const interval = setInterval(async () => {
      try {
        const result = await apiClient("/transactions/confirm", "POST", {
          paymentHash,
        });
        if (result.success) {
          setStatus("paid");
          clearInterval(interval);
        }
      } catch {}
    }, 3000);

    return () => clearInterval(interval);
  }, [paymentHash, status]);

  return (
    <div className="max-w-md mx-auto mt-12 space-y-6 text-center">
      <h1 className="text-2xl font-bold">⚡ Pay with Lightning</h1>
      <p>Click to generate a Lightning invoice.</p>

      <Button onClick={generateInvoice} disabled={status === "pending"}>
        {status === "pending" ? "Waiting for Payment..." : "Generate Invoice"}
      </Button>

      {invoice && (
        <div className="mt-4">
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?data=${invoice}&size=200x200`}
            alt="QR Code"
          />
          <p className="text-sm mt-2 break-all">{invoice}</p>
        </div>
      )}

      {status === "paid" && (
        <div className="text-green-500 font-bold text-lg">
          ✅ Payment Received!
        </div>
      )}
    </div>
  );
}
