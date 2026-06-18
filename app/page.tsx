import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <h1 className="text-4xl font-bold text-purple-500 mb-4">📚 RAG Knowledge System</h1>
        <p className="text-gray-400 text-lg mb-8">
          Upload your documents and chat with them using AI. Powered by FastAPI, Supabase pgvector, and Groq.
        </p>
        <Link
          href="/dashboard"
          className="px-8 py-3 bg-purple-700 hover:bg-purple-600 text-white rounded-lg text-base font-medium transition-colors"
        >
          Get Started →
        </Link>
      </div>
    </main>
  );
}