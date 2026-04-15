"use client";

import { useState, useMemo } from "react";
import { knowledgeBase, CATEGORIES, type Language, type KBEntry } from "@/lib/knowledgeBase";
import Modal from "@/components/Modal";

export default function KnowledgePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedEntry, setSelectedEntry] = useState<KBEntry | null>(null);
  const [lang, setLang] = useState<Language>("en");

  const filtered = useMemo(() => {
    return knowledgeBase.filter((entry) => {
      const matchesCategory = selectedCategory === "All" || entry.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        entry.question.en.toLowerCase().includes(q) ||
        entry.question.ms.toLowerCase().includes(q) ||
        entry.answer.en.toLowerCase().includes(q) ||
        entry.answer.ms.toLowerCase().includes(q) ||
        entry.keywords.some((k) => k.toLowerCase().includes(q)) ||
        entry.category.toLowerCase().includes(q)
      );
    });
  }, [search, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: knowledgeBase.length };
    for (const entry of knowledgeBase) {
      counts[entry.category] = (counts[entry.category] || 0) + 1;
    }
    return counts;
  }, []);

  function formatPreview(text: string, maxLen = 180) {
    const plain = text.replace(/\*\*/g, "").replace(/\n/g, " ").replace(/\s+/g, " ").trim();
    return plain.length > maxLen ? plain.slice(0, maxLen) + "..." : plain;
  }

  function formatContent(text: string) {
    return text.split("\n").map((line, i) => {
      let formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gov-navy">$1</strong>');
      formatted = formatted.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');

      if (line.startsWith("- ")) {
        return (
          <div key={i} className="flex gap-2 ml-3">
            <span className="text-gov-blue mt-0.5 flex-shrink-0">&#8226;</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.slice(2) }} />
          </div>
        );
      }
      if (/^\d+\./.test(line)) {
        return <div key={i} className="ml-3"><span dangerouslySetInnerHTML={{ __html: formatted }} /></div>;
      }
      if (line.trim() === "") return <div key={i} className="h-2" />;
      return <div key={i}><span dangerouslySetInnerHTML={{ __html: formatted }} /></div>;
    });
  }

  return (
    <div className="max-w-7xl">
      {/* Detail modal */}
      <Modal open={!!selectedEntry} onClose={() => setSelectedEntry(null)} title={selectedEntry?.question[lang] || ""}>
        {selectedEntry && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="gov-badge bg-gov-pale text-gov-blue border-gov-blue/20">{selectedEntry.category}</span>
              <span className="text-[10px] text-gov-muted">ID: {selectedEntry.id}</span>
              <div className="ml-auto flex gap-1">
                <button onClick={() => setLang("en")} className={`px-2.5 py-1 rounded text-[10px] font-medium transition-colors ${lang === "en" ? "bg-gov-blue text-white" : "bg-gov-pale text-gov-text border border-gov-border"}`}>EN</button>
                <button onClick={() => setLang("ms")} className={`px-2.5 py-1 rounded text-[10px] font-medium transition-colors ${lang === "ms" ? "bg-gov-blue text-white" : "bg-gov-pale text-gov-text border border-gov-border"}`}>MS</button>
              </div>
            </div>

            {/* Keywords */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gov-muted mb-1.5">Trigger Keywords</p>
              <div className="flex flex-wrap gap-1.5">
                {selectedEntry.keywords.map((kw, i) => (
                  <span key={i} className="text-[11px] bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded">{kw}</span>
                ))}
              </div>
            </div>

            {/* Question */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gov-muted mb-1.5">Question</p>
              <p className="text-sm text-gov-text bg-gov-pale rounded-lg px-4 py-2.5 border border-gov-border">{selectedEntry.question[lang]}</p>
            </div>

            {/* Answer */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gov-muted mb-1.5">Answer</p>
              <div className="text-sm text-gov-text leading-relaxed bg-white rounded-lg px-4 py-3 border border-gov-border max-h-[400px] overflow-y-auto chat-scroll">
                {formatContent(selectedEntry.answer[lang])}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Header */}
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-gov-navy">Pangkalan Pengetahuan AI</h1>
          <p className="text-xs text-gov-muted mt-0.5">AI Knowledge Base — Browse, search, and manage chatbot responses</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-2xl font-bold text-gov-navy">{knowledgeBase.length}</p>
            <p className="text-[10px] text-gov-muted">Total Entries</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gov-navy">{CATEGORIES.length}</p>
            <p className="text-[10px] text-gov-muted">Categories</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-emerald-600">2</p>
            <p className="text-[10px] text-gov-muted">Languages</p>
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div className="mb-4">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gov-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search knowledge base by keyword, question, or answer content..."
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-gov-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-gov-blue/30 focus:border-gov-blue"
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gov-muted hover:text-gov-text">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Category filters */}
      <div className="mb-4 flex flex-wrap gap-2">
        {["All", ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              selectedCategory === cat
                ? "bg-gov-blue text-white"
                : "bg-white text-gov-text border border-gov-border hover:bg-gov-pale"
            }`}
          >
            {cat}
            <span className={`ml-1.5 ${selectedCategory === cat ? "text-white/70" : "text-gov-muted"}`}>
              {categoryCounts[cat] || 0}
            </span>
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs text-gov-muted">
          Showing <span className="font-semibold text-gov-text">{filtered.length}</span> of {knowledgeBase.length} entries
          {search && <span> matching "<span className="font-semibold text-gov-navy">{search}</span>"</span>}
        </p>
      </div>

      {/* KB entries grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((entry) => (
          <div
            key={entry.id}
            onClick={() => { setSelectedEntry(entry); setLang("en"); }}
            className="bg-white rounded-lg border border-gov-border p-4 hover:shadow-md hover:border-gov-blue/30 transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[9px] font-semibold uppercase tracking-wider bg-gov-pale text-gov-blue px-2 py-0.5 rounded border border-gov-blue/10">
                    {entry.category}
                  </span>
                </div>
                <h3 className="text-[13px] font-semibold text-gov-navy group-hover:text-gov-blue transition-colors leading-snug">
                  {entry.question.en}
                </h3>
                <p className="text-[11px] text-gov-muted mt-0.5">{entry.question.ms}</p>
              </div>
              <svg className="w-4 h-4 text-gov-muted/40 group-hover:text-gov-blue flex-shrink-0 mt-1 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>

            <p className="text-[11px] text-gov-muted leading-relaxed mb-2.5">{formatPreview(entry.answer.en)}</p>

            <div className="flex flex-wrap gap-1">
              {entry.keywords.slice(0, 5).map((kw, i) => (
                <span key={i} className="text-[9px] bg-gray-50 text-gray-500 px-1.5 py-0.5 rounded border border-gray-100">{kw}</span>
              ))}
              {entry.keywords.length > 5 && (
                <span className="text-[9px] text-gov-muted">+{entry.keywords.length - 5} more</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gov-border">
          <svg className="w-10 h-10 text-gov-muted/30 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-sm text-gov-muted">No entries found matching your search.</p>
          <button onClick={() => { setSearch(""); setSelectedCategory("All"); }} className="text-xs text-gov-blue hover:underline mt-2">
            Clear filters
          </button>
        </div>
      )}

      {/* Info box */}
      <div className="mt-6 bg-gov-pale/50 rounded-lg border border-gov-blue/10 px-5 py-4">
        <h3 className="text-sm font-bold text-gov-navy mb-2">How the Knowledge Base Works</h3>
        <div className="grid grid-cols-3 gap-4 text-xs text-gov-muted leading-relaxed">
          <div>
            <p className="font-semibold text-gov-text mb-1">Keyword Matching</p>
            <p>Each entry has trigger keywords. When a user's message matches these keywords, the corresponding answer is returned.</p>
          </div>
          <div>
            <p className="font-semibold text-gov-text mb-1">Bilingual Support</p>
            <p>Every entry has both English and Bahasa Melayu versions. The system auto-detects the user's language from their message.</p>
          </div>
          <div>
            <p className="font-semibold text-gov-text mb-1">Customizable</p>
            <p>Entries can be added, edited, or removed to match your organization's specific policies and procedures.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
