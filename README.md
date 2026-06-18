# 📚 RAG Knowledge System

An AI-powered document knowledge base. Upload PDFs and query them with cited answers using retrieval-augmented generation.

**Live Demo:** [your-vercel-url.vercel.app](rag-knowledge-system.vercel.app)

## Features
- Upload PDFs and ingest them into a vector database
- Query documents with natural language
- Get cited answers with source chunks and similarity scores
- Per-user document isolation with Supabase Auth
- Document library with delete functionality

## Tech Stack
- **Frontend:** Next.js 16, TypeScript, Tailwind CSS, Vercel
- **Backend:** FastAPI, Python 3.11, Railway
- **AI:** Groq (llama-3.3-70b-versatile), all-MiniLM-L6-v2 embeddings
- **Database:** Supabase PostgreSQL + pgvector

## How It Works
1. PDF uploaded → text extracted with PyMuPDF
2. Text chunked into 200-word segments with 50-word overlap
3. Each chunk embedded with all-MiniLM-L6-v2 (384-dim vectors)
4. Vectors stored in Supabase pgvector
5. Query embedded → cosine similarity search → top chunks retrieved
6. Chunks + query sent to Groq → cited answer returned

## Local Setup
```bash
npm install
cp .env.local.example .env.local
# Add your Supabase credentials
npm run dev
```

## Phase 2 of 8 — AI + Web3 Engineering Roadmap
Built as part of a 22-week compressed roadmap targeting remote AI+Web3 engineering roles.