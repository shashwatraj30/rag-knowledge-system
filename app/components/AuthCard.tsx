 "use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function AuthCard({ onLogin }: { onLogin: (userId: string) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");

  async function handleAuth() {
    setLoading(true);
    setError("");

    const { data, error } =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    if (error) {
      setError("❌ " + error.message);
    } else if (data.user) {
      onLogin(data.user.id);
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center">
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-purple-500 mb-2">📚 RAG Knowledge System</h1>
        <p className="text-gray-500 text-sm mb-6">Sign in to access your document knowledge base</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 bg-[#111] border border-[#333] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 mb-3"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAuth()}
          className="w-full px-4 py-2 bg-[#111] border border-[#333] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 mb-4"
        />

        <button
          onClick={handleAuth}
          disabled={loading}
          className="w-full py-2 bg-purple-700 hover:bg-purple-600 disabled:bg-gray-600 text-white rounded-lg text-sm transition-colors mb-3"
        >
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Sign Up"}
        </button>

        <p className="text-center text-sm text-gray-500">
          {mode === "login" ? "No account?" : "Already have one?"}{" "}
          <button
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="text-purple-400 hover:text-purple-300"
          >
            {mode === "login" ? "Sign up" : "Login"}
          </button>
        </p>

        {error && <p className="mt-4 text-sm text-red-400 text-center">{error}</p>}
      </div>
    </div>
  );
}
