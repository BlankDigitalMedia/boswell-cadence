"use client";

import { useState } from "react";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "flowchart", label: "Flowchart" },
  { id: "templates", label: "Templates" },
  { id: "newsletter", label: "Newsletter" },
  { id: "stages", label: "Lead Stages" },
  { id: "reference", label: "Quick Ref" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-blue text-white shadow-lg">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-gold font-bold text-brand-blue text-lg">
            SB
          </div>
          <div>
            <div className="font-semibold text-sm leading-tight">Sam Boswell</div>
            <div className="text-xs text-white/70">1-3-5-7 Follow-Up Cadence</div>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="px-3 py-1.5 text-sm rounded-md hover:bg-white/10 transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md hover:bg-white/10"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 px-4 py-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 text-sm rounded-md hover:bg-white/10"
            >
              {s.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
