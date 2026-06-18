"use client";

import { useState } from "react";

const BASE = "https://ai-copilot-production-c2eb.up.railway.app";

interface Source {
    content_preview: string;
    source: string;
    similarity: number;
    chunk_index: number;
  }

interface RAGResponse {
  answer: string;
  sources: Source[];
  query: string;
}

export default function QueryCard({ userId }: { userId: string }) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<RAGResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleQuery() {
    if (!query.trim()) return setError("❌ Please enter a question");
    if (query.trim().length < 3) return setError("❌ Query too short — minimum 3 characters");
    if (query.trim().length > 500) return setError("❌ Query too long — maximum 500 characters");
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(
        `${BASE}/rag-query?query=${encodeURIComponent(query)}&user_id=${userId}`,
        { method: "GET" }
      );
      if (!res.ok) {
        if (res.status === 429) return setError("❌ Too many requests — wait a moment");
        if (res.status === 500) return setError("❌ Server error — try again");
        return setError("❌ Something went wrong");
      }
      const data = await res.json();
      setResult(data);
    } catch (e) {
      setError("❌ Network error — check your connection");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6">
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
        Ask Your Documents
      </h2>
      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleQuery()}
          placeholder="Ask anything about your uploaded documents..."
          className="flex-1 px-4 py-2 bg-[#111] border border-[#333] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
        />
        <button
          onClick={handleQuery}
          disabled={loading}
          className="px-6 py-2 bg-purple-700 hover:bg-purple-600 disabled:bg-gray-600 text-white rounded-lg text-sm transition-colors w-full sm:w-auto"
        >
          {loading ? "Thinking..." : "Ask"}
        </button>
      </div>

      {error && <p className="text-sm text-red-400 mb-4">{error}</p>}

      {result && (
        <div className="flex flex-col gap-4">
          <div className="bg-[#111] border border-[#222] rounded-lg p-4">
            <p className="text-xs text-purple-400 uppercase tracking-widest mb-2">Answer</p>
            <p className="text-sm text-gray-200 leading-relaxed">{result.answer}</p>
          </div>

          {result.sources && result.sources.length > 0 && (
            <div className="flex flex-col gap-2">
              <p className="text-xs text-gray-500 uppercase tracking-widest">Sources</p>
              {result.sources.map((source, i) => (
                <div key={i} className="bg-[#111] border border-[#222] rounded-lg p-3">
                  <div className="flex justify-between items-center mb-1">
                   <span className="text-xs text-purple-400">{source.source}</span>
                    <span className="text-xs text-gray-500">
                      {Math.round(source.similarity * 100)}% match
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{source.content_preview}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
} 
