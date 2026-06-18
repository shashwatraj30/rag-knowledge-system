"use client";

import { useState } from "react";

const BASE = "https://ai-copilot-production-c2eb.up.railway.app";

export default function UploadCard({ userId, onUploadSuccess }: { userId: string; onUploadSuccess: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  
  async function handleUpload() {
    console.log("userId value:", userId);
    if (!userId) return setStatus("❌ Please login first");
    if (!file) return setStatus("❌ Please select a PDF first");
    if (!file.name.endsWith(".pdf")) return setStatus("❌ Only PDF files accepted");
    if (file.size === 0) return setStatus("❌ File is empty");
    setLoading(true);
    setStatus("⏳ Uploading & processing... this may take up to 30 seconds for larger files");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("user_id", userId);

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 60000);

      console.log("Sending userId:", userId);
      const res = await fetch(`${BASE}/ingest-pdf`, {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!res.ok) {
        if (res.status === 429) return setStatus("❌ Too many uploads — wait a moment");
        if (res.status === 400) return setStatus("❌ Invalid file — check your PDF");
        return setStatus("❌ Upload failed");
      }

      const data = await res.json();
      setStatus(`✅ ${data.message || "Upload successful"}`);
      onUploadSuccess();
    } catch (e: any) {
      if (e.name === "AbortError") return setStatus("❌ Upload timed out — try a smaller PDF");
      setStatus("❌ Network error — check your connection");
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6">
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
        Upload PDF
      </h2>
      <input
        type="file"
        accept=".pdf"
        onChange={(e) => {
            const selected = e.target.files?.[0] || null;
            if (selected && selected.size > 10 * 1024 * 1024) {
              setStatus("❌ File too large. Max size is 10MB");
              return;
            }
            setFile(selected);
          }}
        className="w-full text-sm text-gray-300 mb-4 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-700 file:text-white hover:file:bg-purple-600 cursor-pointer"
      />
      <button
        onClick={handleUpload}
        disabled={loading}
        className="px-6 py-2 bg-purple-700 hover:bg-purple-600 disabled:bg-gray-600 text-white rounded-lg text-sm transition-colors"
      >
        {loading ? "Uploading..." : "Upload & Ingest"}
      </button>
      {status && (
        <p className={`mt-4 text-sm ${status.startsWith("❌") ? "text-red-400" : status.startsWith("⏳") ? "text-yellow-400" : "text-green-400"}`}>
          {status}
        </p>
      )}
    </div>
  );
} 
