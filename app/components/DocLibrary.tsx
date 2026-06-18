"use client";

import { useState, useEffect } from "react";

const BASE = "https://ai-copilot-production-c2eb.up.railway.app";

interface Document {
  filename: string;
  chunks: number;
  created_at: string;
}

export default function DocLibrary({ userId, refreshTrigger }: { userId: string; refreshTrigger: number }) {
  const [docs, setDocs] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetchDocs();
  }, [userId, refreshTrigger]);

  async function fetchDocs() {
    setLoading(true);
    try {
      const res = await fetch(`${BASE}/my-documents?user_id=${userId}`);
      const data = await res.json();
      setDocs(data.documents || []);
    } catch (e) {
      console.error("Failed to fetch documents");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(filename: string) {
    if (!confirm(`Delete "${filename}"?`)) return;
    setDeleting(filename);
    try {
      await fetch(`${BASE}/delete-document?user_id=${userId}&filename=${encodeURIComponent(filename)}`, {
        method: "DELETE",
      });
      setDocs(docs.filter(d => d.filename !== filename));
    } catch (e) {
      alert("Failed to delete");
    } finally {
      setDeleting(null);
    }
  }

  if (loading) return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6">
      <p className="text-gray-500 text-sm">Loading documents...</p>
    </div>
  );

  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6">
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-4">
        My Documents ({docs.length})
      </h2>

      {docs.length === 0 ? (
        <p className="text-gray-500 text-sm">No documents uploaded yet.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {docs.map((doc) => (
            <div key={doc.filename} className="flex justify-between items-center bg-[#111] border border-[#222] rounded-lg px-4 py-3">
              <div>
                <p className="text-sm text-white">{doc.filename}</p>
                <p className="text-xs text-gray-500">{doc.chunks} chunks · {new Date(doc.created_at).toLocaleDateString()}</p>
              </div>
              <button
                onClick={() => handleDelete(doc.filename)}
                disabled={deleting === doc.filename}
                className="px-3 py-1 bg-red-700 hover:bg-red-600 disabled:bg-gray-600 text-white rounded-lg text-xs transition-colors"
              >
                {deleting === doc.filename ? "Deleting..." : "Delete"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}