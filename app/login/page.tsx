"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!/.+@.+\..+/.test(email) || password.length < 8) {
      setError("Enter a valid email and an 8+ character password.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        return;
      }

      router.push("/resume"); // ✅ redirect to Resume page
    } catch (e) {
      console.error(e);
      setError("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="w-screen h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: 'url("/wallpaper.png")' }}
    >
      <div className="flex flex-wrap items-center justify-center gap-20 max-w-[1300px] w-full px-4">
        {/* Left Image */}
        <div className="flex-shrink-0">
          <img
            src="/Card.png"
            alt="Documents"
            className="rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300 w-[380px] h-auto"
          />
        </div>

        {/* Right Form */}
        <div className="bg-white p-10 rounded-2xl shadow-2xl w-[430px] min-h-[520px] flex flex-col items-center border-2 border-gray-300">
          <h1 className="text-3xl font-extrabold mb-6 text-gray-900 text-center">
            Sign in
          </h1>

          {error && (
            <div className="w-full max-w-sm bg-red-100 text-red-700 px-3 py-2 rounded mb-3 text-sm font-bold border border-red-400">
              {error}
            </div>
          )}

          <form
            className="flex flex-col gap-6 w-full max-w-sm"
            onSubmit={handleSubmit}
          >
            {/* Email Input */}
            <div className="flex flex-col gap-2">
              <label className="text-base font-extrabold text-gray-800">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-blue-700" strokeWidth={3} />
                <input
                  type="email"
                  value={email}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-12 py-3 rounded-lg border-2 border-gray-400 text-base font-bold placeholder:text-gray-600 focus:border-blue-700 focus:ring-2 focus:ring-blue-400 outline-none transition text-gray-900"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="flex flex-col gap-2">
              <label className="text-base font-extrabold text-gray-800">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-blue-700" strokeWidth={3} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full px-12 py-3 rounded-lg border-2 border-gray-400 text-base font-bold placeholder:text-gray-600 focus:border-blue-700 focus:ring-2 focus:ring-blue-400 outline-none transition text-gray-900"
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-800 font-bold hover:underline"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-blue-700 text-white font-extrabold hover:bg-blue-800 transition disabled:bg-gray-400"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-sm text-gray-700 font-extrabold">
            New here?{" "}
            <a href="/register" className="text-blue-700 font-extrabold hover:underline">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
