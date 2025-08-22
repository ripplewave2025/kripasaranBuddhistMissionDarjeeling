"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import supabase from "@/lib/supabaseClient";

type Mode = "login" | "signup";

export default function AuthPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg(null);

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({ email, password: pass });
      if (error) {
        setMsg(error.message);
        setLoading(false);
        return;
      }
      router.push("/members");
      return;
    }

    // signup
    const { data, error } = await supabase.auth.signUp({ email, password: pass });
    if (error) {
      setMsg(error.message);
      setLoading(false);
      return;
    }

    // If "Confirm email" is OFF in Supabase, session is created immediately.
    if (data.session) {
      router.push("/members");
    } else {
      setMsg("Check your inbox to confirm your account, then return to log in.");
      setLoading(false);
    }
  }

  return (
    <main className="grid place-items-center min-h-screen bg-gradient-to-br from-green-50 to-white">
      <div className="w-full max-w-md bg-white border rounded-2xl shadow-sm p-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            className={`flex-1 py-2 rounded-lg font-semibold ${mode === "login" ? "bg-green-700 text-white" : "bg-gray-100"}`}
            onClick={() => setMode("login")}
            type="button"
          >
            Log in
          </button>
          <button
            className={`flex-1 py-2 rounded-lg font-semibold ${mode === "signup" ? "bg-green-700 text-white" : "bg-gray-100"}`}
            onClick={() => setMode("signup")}
            type="button"
          >
            Sign up
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.org"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              className="mt-1 w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
              placeholder="••••••••"
            />
          </div>

          {msg && (
            <div className="text-sm p-3 rounded bg-yellow-50 text-yellow-900 border border-yellow-200">
              {msg}
            </div>
          )}

          <button
            disabled={loading}
            className="w-full py-2 rounded-lg bg-green-700 text-white font-semibold hover:bg-green-800 disabled:opacity-60"
          >
            {loading ? (mode === "login" ? "Logging in…" : "Creating account…") : (mode === "login" ? "Log in" : "Create account")}
          </button>

          <p className="text-xs text-gray-500 text-center">
            By continuing you agree to our community guidelines and privacy policy.
          </p>
        </form>
      </div>
    </main>
  );
}
