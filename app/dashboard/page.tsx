 
"use client";

import { useState, useEffect } from "react";
import UploadCard from "../components/UploadCard";

export default function Dashboard() {
  const [userId, setUserId] = useState("");

  useEffect(() => {
    // Temporary hardcoded userId for testing — will replace with Supabase Auth on Day 10
    setUserId("test-user-123");
  }, []);

  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white p-8">
      <h1 className="text-2xl font-bold text-purple-500 mb-8">
        📚 RAG Knowledge System
      </h1>
      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        <UploadCard userId={userId} />
      </div>
    </main>
  );
}