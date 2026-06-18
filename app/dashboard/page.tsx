"use client";

import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import AuthCard from "../components/AuthCard";
import UploadCard from "../components/UploadCard";
import QueryCard from "../components/QueryCard";
import DocLibrary from "../components/DocLibrary";

export default function Dashboard() {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) setUserId(session.user.id);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user?.id ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    setUserId(null);
  }

  if (loading) return (
    <main className="min-h-screen bg-[#0f0f0f] flex items-center justify-center">
      <p className="text-gray-500">Loading...</p>
    </main>
  );

  if (!userId) return <AuthCard onLogin={setUserId} />;

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white p-4 md:p-8">
      <div className="max-w-2xl mx-auto w-full">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-purple-500">📚 RAG Knowledge System</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-700 hover:bg-red-600 text-white rounded-lg text-sm transition-colors"
          >
            Logout
          </button>
        </div>
        <div className="flex flex-col gap-6">
          <UploadCard userId={userId} onUploadSuccess={() => setRefreshTrigger(r => r + 1)} />
          <QueryCard userId={userId} />
          <DocLibrary userId={userId} refreshTrigger={refreshTrigger} />
        </div>
      </div>
    </main>
  );
}