"use client";

import { ReactNode } from "react";

interface ArchitectureDiagramProps {
  activeLayer: string | null;
  onLayerHover: (layerId: string | null) => void;
}

interface NodeDef {
  label: string;
  sublabel?: string;
  icon: ReactNode;
}

interface LayerDef {
  id: string;
  label: string;
  color: string;
  nodes: NodeDef[];
}

const LAYERS: LayerDef[] = [
  {
    id: "user",
    label: "USER INTERFACE",
    color: "#234B8A",
    nodes: [
      {
        label: "Web Browser",
        sublabel: "e-Pekerja Portal",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
      },
      {
        label: "Mobile App",
        sublabel: "iOS / Android",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>,
      },
      {
        label: "Officer Dashboard",
        sublabel: "Admin Panel",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>,
      },
    ],
  },
  {
    id: "engine",
    label: "AI CHATBOT ENGINE",
    color: "#1C2B5E",
    nodes: [
      {
        label: "NLP Processing",
        sublabel: "Language Detection & Intent",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
      },
      {
        label: "Knowledge Base",
        sublabel: "19 Categories, Bilingual",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
      },
      {
        label: "Skill Router",
        sublabel: "Intent → Skill Mapping",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
      },
    ],
  },
  {
    id: "skills",
    label: "AI SKILLS",
    color: "#D4AF37",
    nodes: [
      {
        label: "KB Query",
        sublabel: "FAQ Matching",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
      },
      {
        label: "Worker Lookup",
        sublabel: "Query Worker DB",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
      },
      {
        label: "Employer Lookup",
        sublabel: "Query Employer DB",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
      },
      {
        label: "Compliance Check",
        sublabel: "Risk Assessment",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
      },
      {
        label: "Document Status",
        sublabel: "Verification Check",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
      },
    ],
  },
  {
    id: "gateway",
    label: "API GATEWAY",
    color: "#2E5EA6",
    nodes: [
      {
        label: "Authentication",
        sublabel: "OAuth 2.0 / JWT",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>,
      },
      {
        label: "Rate Limiting",
        sublabel: "100 req/min per user",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      },
      {
        label: "Audit Logging",
        sublabel: "Full Request/Response Log",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
      },
    ],
  },
  {
    id: "masking",
    label: "DATA MASKING LAYER",
    color: "#059669",
    nodes: [
      {
        label: "PII Detection",
        sublabel: "Auto-detect sensitive fields",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>,
      },
      {
        label: "Field-Level Masking",
        sublabel: "Name, IC, Passport, Phone",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>,
      },
      {
        label: "PDPA Compliance",
        sublabel: "Data Protection Act",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
      },
      {
        label: "Audit Trail",
        sublabel: "Access Logging & Tracking",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>,
      },
    ],
  },
  {
    id: "database",
    label: "DATABASE LAYER",
    color: "#234B8A",
    nodes: [
      {
        label: "Worker DB",
        sublabel: "124,850 Records",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
      },
      {
        label: "Employer DB",
        sublabel: "8,420 Records",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
      },
      {
        label: "Document Store",
        sublabel: "2.1M Documents",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" /></svg>,
      },
      {
        label: "Compliance DB",
        sublabel: "Audit & Risk Data",
        icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
      },
    ],
  },
];

function Connector({ animate }: { animate?: boolean }) {
  return (
    <div className="flex justify-center py-1">
      <div className="flex flex-col items-center">
        <div className={`w-0.5 h-5 ${animate ? "animate-data-flow bg-gov-blue" : "bg-gov-blue/25"}`} />
        <svg className="w-2.5 h-2.5 text-gov-blue/40" viewBox="0 0 10 10" fill="currentColor">
          <path d="M5 10L0 4h10z" />
        </svg>
      </div>
    </div>
  );
}

function NodeBox({ node, dimmed }: { node: NodeDef; dimmed: boolean }) {
  return (
    <div className={`bg-white border border-gov-border rounded-lg px-4 py-3 text-center min-w-[120px] transition-all hover:shadow-md hover:border-gov-blue/40 ${dimmed ? "opacity-30" : ""}`}>
      <div className="flex justify-center mb-1.5 text-gov-blue">{node.icon}</div>
      <p className="text-[11px] font-semibold text-gov-navy leading-tight">{node.label}</p>
      {node.sublabel && <p className="text-[9px] text-gov-muted mt-0.5 leading-tight">{node.sublabel}</p>}
    </div>
  );
}

export default function ArchitectureDiagram({ activeLayer, onLayerHover }: ArchitectureDiagramProps) {
  return (
    <div className="flex flex-col gap-0">
      {LAYERS.map((layer, layerIndex) => {
        const isActive = activeLayer === layer.id;
        const isDimmed = activeLayer !== null && !isActive;

        return (
          <div key={layer.id}>
            {layerIndex > 0 && <Connector animate={isActive || activeLayer === LAYERS[layerIndex - 1].id} />}
            <div
              className={`rounded-lg border-2 transition-all ${isActive ? "ring-2 ring-offset-2 shadow-lg" : ""} ${isDimmed ? "opacity-40" : ""}`}
              style={{
                borderColor: layer.color + (isActive ? "" : "40"),
                ringColor: layer.color,
              }}
              onMouseEnter={() => onLayerHover(layer.id)}
              onMouseLeave={() => onLayerHover(null)}
            >
              {/* Layer header */}
              <div className="px-4 py-2 rounded-t-md flex items-center justify-between" style={{ backgroundColor: layer.color }}>
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">{layer.label}</span>
                <span className="text-[9px] text-white/50">{layer.nodes.length} components</span>
              </div>
              {/* Layer nodes */}
              <div className="px-4 py-3 bg-gov-cream/50 rounded-b-md flex flex-wrap gap-3 justify-center">
                {layer.nodes.map((node, i) => (
                  <NodeBox key={i} node={node} dimmed={false} />
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
