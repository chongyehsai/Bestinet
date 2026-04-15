"use client";

import { useState } from "react";
import type { SkillResult } from "@/lib/skills";

interface SkillResponseCardProps {
  skillResult: SkillResult;
}

const STATUS_COLORS: Record<string, string> = {
  "Active": "text-emerald-700 bg-emerald-50",
  "Valid": "text-emerald-700 bg-emerald-50",
  "Cleared": "text-emerald-700 bg-emerald-50",
  "On file": "text-emerald-700 bg-emerald-50",
  "Paid": "text-emerald-700 bg-emerald-50",
  "Up to date": "text-emerald-700 bg-emerald-50",
  "Meets standards": "text-emerald-700 bg-emerald-50",
  "Low": "text-emerald-700 bg-emerald-50",
  "Expiring Soon": "text-amber-700 bg-amber-50",
  "Pending Review": "text-amber-700 bg-amber-50",
  "Needs Attention": "text-amber-700 bg-amber-50",
  "Review needed": "text-amber-700 bg-amber-50",
  "Inspection due": "text-amber-700 bg-amber-50",
  "Medium": "text-amber-700 bg-amber-50",
  "High": "text-red-700 bg-red-50",
  "Overdue": "text-red-700 bg-red-50",
  "Expired": "text-red-700 bg-red-50",
};

function getStatusStyle(value: string): string | null {
  for (const [key, style] of Object.entries(STATUS_COLORS)) {
    if (value === key || value.startsWith(key)) return style;
  }
  return null;
}

export default function SkillResponseCard({ skillResult }: SkillResponseCardProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="mb-3 rounded-lg border border-gov-blue/20 overflow-hidden bg-white shadow-sm">
      {/* Header */}
      <div className="bg-gov-navy px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-gov-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
          </svg>
          <span className="text-xs font-semibold text-white">{skillResult.skillName}</span>
          <span className="text-[9px] bg-gov-gold/20 text-gov-gold px-2 py-0.5 rounded-full font-medium">
            Skill Invoked
          </span>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="p-1 hover:bg-white/10 rounded transition-colors"
        >
          <svg className={`w-3.5 h-3.5 text-white/60 transition-transform ${expanded ? "" : "-rotate-90"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {expanded && (
        <>
          {/* API call simulation */}
          <div className="px-3 py-2 bg-gray-900 font-mono text-[11px] flex items-center gap-2">
            <span className="text-emerald-400 font-semibold">GET</span>
            <span className="text-gray-300">{skillResult.apiEndpoint}</span>
            <span className="text-gray-600 ml-auto">// {skillResult.responseTimeMs}ms</span>
            <span className={`text-[9px] px-1.5 py-0.5 rounded ${skillResult.found ? "bg-emerald-900 text-emerald-400" : "bg-red-900 text-red-400"}`}>
              {skillResult.found ? "200 OK" : "404"}
            </span>
          </div>

          {/* Data table */}
          {skillResult.found && (
            <div className="px-2 py-2">
              {Object.entries(skillResult.data).map(([key, value], i) => {
                const statusStyle = getStatusStyle(value);
                return (
                  <div key={key} className={`flex items-center py-1.5 px-2 rounded text-[11px] ${i % 2 === 0 ? "bg-gov-cream/50" : ""}`}>
                    <span className="w-[120px] font-semibold text-gov-navy flex-shrink-0">{key}</span>
                    {statusStyle ? (
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${statusStyle}`}>{value}</span>
                    ) : (
                      <span className="text-gov-text font-mono text-[11px]">{value}</span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {!skillResult.found && (
            <div className="px-4 py-4 text-center">
              <svg className="w-6 h-6 text-gov-muted/30 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="text-xs text-gov-muted">No record found for {skillResult.query}</p>
            </div>
          )}

          {/* Footer */}
          <div className="px-3 py-2 border-t border-gov-border bg-gov-pale/50 flex items-center justify-between">
            <span className="text-[9px] text-gov-muted font-mono">
              Audit: {skillResult.auditLogId}
            </span>
            <span className="text-[9px] text-gov-muted flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Data masked per PDPA
            </span>
          </div>
        </>
      )}
    </div>
  );
}
