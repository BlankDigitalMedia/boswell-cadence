"use client";

import { useState } from "react";

interface TemplateCardProps {
  day: number;
  type: "text" | "email";
  subject?: string;
  label: string;
  content: string;
  color: string;
}

export default function TemplateCard({ day, type, subject, label, content, color }: TemplateCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`rounded-xl border-2 ${color} overflow-hidden bg-white shadow-sm`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{type === "text" ? "💬" : "📧"}</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Day {day}
              </span>
              <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {type === "text" ? "Text" : "Email"}
              </span>
            </div>
            <div className="font-semibold text-slate-900 text-sm">{label}</div>
          </div>
        </div>
        <svg
          className={`w-5 h-5 text-slate-400 transition-transform ${expanded ? "rotate-180" : ""}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {expanded && (
        <div className="border-t border-slate-100 px-4 py-4">
          {subject && (
            <div className="mb-3 rounded-md bg-slate-50 px-3 py-2">
              <span className="text-xs font-medium text-slate-500">Subject: </span>
              <span className="text-sm font-medium text-slate-800">{subject}</span>
            </div>
          )}
          <div className="rounded-lg bg-slate-50 p-4 font-mono text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
            {content}
          </div>
        </div>
      )}
    </div>
  );
}
