import { useState, useMemo } from "react";
import { Database, Search, BookOpen, Zap } from "lucide-react";
import KnowledgeCard from "../components/KnowledgeCard.jsx";
import { knowledgeCategories, knowledgeDocs } from "../data/knowledge.js";

export default function Knowledge() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return knowledgeDocs.filter((d) => {
      const inCat = category === "all" || d.category === category;
      const inSearch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.snippet.toLowerCase().includes(q);
      return inCat && inSearch;
    });
  }, [query, category]);

  const totalChunks = knowledgeDocs.reduce((s, d) => s + d.chunks, 0);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="mb-8">
        <span className="pill mb-3">RAG knowledge</span>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mt-3">
          What Libra knows about your company.
        </h1>
        <p className="text-muted mt-2 max-w-2xl">
          Every document, roster, and policy that Libra retrieves from when planning an onboarding.
          Click any card to see the snippet, chunk count, and which agent steps it drives.
        </p>
      </div>

      {/* Hero summary */}
      <div className="card p-5 mb-6 border-accent/30 bg-accent/5">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-md bg-accent/15 border border-accent/40 flex items-center justify-center shrink-0">
            <Database size={16} className="text-accent" />
          </div>
          <div className="flex-1">
            <div className="font-semibold flex items-center gap-2 flex-wrap">
              <span>{knowledgeDocs.length} documents indexed</span>
              <span className="text-muted text-sm font-normal">·</span>
              <span className="text-muted text-sm font-normal mono">{totalChunks} chunks</span>
              <span className="text-muted text-sm font-normal">·</span>
              <span className="text-muted text-sm font-normal">{knowledgeCategories.length} categories</span>
            </div>
            <div className="text-sm text-muted mt-1">
              Libra reads your knowledge base before every action. Templates drive plans, rosters drive
              people choices, policies drive what gets attached, indexes are refreshed continuously.
            </div>
          </div>
        </div>
      </div>

      {/* Search + category filter */}
      <div className="card p-4 mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 flex-1 min-w-[260px]">
            <Search size={14} className="text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search documents, snippets, summaries..."
              className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted"
            />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <CategoryButton id="all" active={category === "all"} onClick={() => setCategory("all")} count={knowledgeDocs.length}>
              All
            </CategoryButton>
            {knowledgeCategories.map((c) => {
              const count = knowledgeDocs.filter((d) => d.category === c.id).length;
              return (
                <CategoryButton
                  key={c.id}
                  id={c.id}
                  active={category === c.id}
                  onClick={() => setCategory(c.id)}
                  count={count}
                >
                  {c.name}
                </CategoryButton>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grouped or flat */}
      {category === "all" && !query ? (
        <div className="space-y-10">
          {knowledgeCategories.map((c) => {
            const docs = knowledgeDocs.filter((d) => d.category === c.id);
            if (!docs.length) return null;
            return (
              <section key={c.id}>
                <div className="flex items-baseline gap-3 mb-1">
                  <h2 className="text-xl font-semibold tracking-tight">{c.name}</h2>
                  <span className="text-xs text-muted mono">{docs.length} docs</span>
                </div>
                <p className="text-sm text-muted mb-4 max-w-2xl">{c.blurb}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  {docs.map((d) => (
                    <KnowledgeCard key={d.name} doc={d} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <>
          <div className="text-xs text-muted mb-3 mono uppercase tracking-wider">
            Showing {filtered.length} {filtered.length === 1 ? "document" : "documents"}
          </div>
          {filtered.length ? (
            <div className="grid md:grid-cols-2 gap-4">
              {filtered.map((d) => (
                <KnowledgeCard key={d.name} doc={d} />
              ))}
            </div>
          ) : (
            <div className="card p-8 text-center text-muted">
              No documents match "{query}".
            </div>
          )}
        </>
      )}

      {/* How RAG fits in */}
      <div className="mt-12 grid md:grid-cols-3 gap-4">
        <div className="card p-5">
          <BookOpen size={16} className="text-accent" />
          <div className="font-semibold mt-3">Indexed, not pasted.</div>
          <p className="text-sm text-muted mt-1.5 leading-relaxed">
            Documents are chunked and embedded once. Libra retrieves only the chunks that matter for the current step — no big prompts, no stale context.
          </p>
        </div>
        <div className="card p-5">
          <Zap size={16} className="text-accent" />
          <div className="font-semibold mt-3">Live indexes refresh continuously.</div>
          <p className="text-sm text-muted mt-1.5 leading-relaxed">
            Calendars, on-call rotations and rosters re-sync every few minutes. Snapshots are dated so the agent always knows how fresh its data is.
          </p>
        </div>
        <div className="card p-5">
          <Database size={16} className="text-accent" />
          <div className="font-semibold mt-3">Decisions are explainable.</div>
          <p className="text-sm text-muted mt-1.5 leading-relaxed">
            Every retrieval is logged with source, score, and the step it informed. Why was Rahul picked as buddy? Open the trace.
          </p>
        </div>
      </div>
    </div>
  );
}

function CategoryButton({ active, onClick, count, children }) {
  return (
    <button
      onClick={onClick}
      className={`text-xs px-3 py-1.5 rounded-md border transition-colors ${
        active
          ? "bg-accent/10 border-accent/40 text-accent"
          : "bg-surface border-border text-muted hover:text-text hover:border-zinc-300"
      }`}
    >
      {children}
      <span className="ml-1.5 text-[10px] opacity-70 mono">{count}</span>
    </button>
  );
}
