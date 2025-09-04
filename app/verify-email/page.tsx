"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function VerifyEmail() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [message, setMessage] = useState("Verifying...");

  useEffect(() => {
    if (!token) return;
    fetch("/api/verify-email", {
      method: "POST",
      body: JSON.stringify({ token }),
    })
      .then((res) => res.json())
      .then((data) => setMessage(data.message || "Verification failed"))
      .catch(() => setMessage("Verification failed"));
  }, [token]);

  return (
    <div className="min-h-screen flex items-center justify-center text-center">
      <h1 className="text-2xl font-bold">{message}</h1>
    </div>
  );
}
