"use client";

import { useState } from "react";

const days = [
  {
    day: 1,
    label: "First Contact",
    color: "bg-emerald-500",
    border: "border-emerald-500",
    lightBg: "bg-emerald-50",
    touches: [
      { type: "text", label: "Auto-text from salesperson" },
      { type: "email", label: "Welcome + Boswell Advantage intro" },
      { type: "call", label: "Task: Phone call within 60 min" },
    ],
  },
  {
    day: 3,
    label: "Value Build",
    color: "bg-blue-500",
    border: "border-blue-500",
    lightBg: "bg-blue-50",
    touches: [
      { type: "text", label: "Soft check-in + vehicle mention" },
      { type: "email", label: "Boswell Advantage video + value prop" },
    ],
  },
  {
    day: 5,
    label: "Escalation",
    color: "bg-amber-500",
    border: "border-amber-500",
    lightBg: "bg-amber-50",
    touches: [
      { type: "text", label: "Urgency / availability update" },
      { type: "task", label: "Manager reviews lead status" },
    ],
  },
  {
    day: 7,
    label: "Final Touch",
    color: "bg-red-500",
    border: "border-red-500",
    lightBg: "bg-red-50",
    touches: [
      { type: "email", label: "\"Door is always open\" farewell" },
      { type: "task", label: "Assign lead stage: Hot / Warm / Just Browsing" },
    ],
  },
];

const typeIcons: Record<string, { icon: string; label: string }> = {
  text: { icon: "💬", label: "Text" },
  email: { icon: "📧", label: "Email" },
  call: { icon: "📞", label: "Phone" },
  task: { icon: "📋", label: "Task" },
};

export default function FlowChart() {
  const [activeDay, setActiveDay] = useState<number | null>(null);

  return (
    <div className="space-y-6">
      {/* Timeline */}
      <div className="relative">
        {days.map((d, i) => (
          <div key={d.day} className="relative flex gap-4 md:gap-6 pb-8 last:pb-0">
            {/* Vertical line */}
            {i < days.length - 1 && (
              <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-slate-200 md:left-6" />
            )}

            {/* Day circle */}
            <div className="relative z-10 flex-shrink-0">
              <button
                onClick={() => setActiveDay(activeDay === d.day ? null : d.day)}
                className={`flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full text-white font-bold text-sm md:text-base shadow-md transition-transform hover:scale-110 ${d.color}`}
              >
                D{d.day}
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <button
                onClick={() => setActiveDay(activeDay === d.day ? null : d.day)}
                className="w-full text-left"
              >
                <div className="flex items-baseline gap-2 flex-wrap">
                  <h3 className="text-lg font-semibold text-slate-900">
                    Day {d.day}: {d.label}
                  </h3>
                  <span className="text-sm text-slate-500">
                    {d.touches.length} touch{d.touches.length !== 1 ? "es" : ""}
                  </span>
                </div>
              </button>

              {/* Touch details */}
              <div
                className={`mt-2 space-y-2 transition-all duration-200 ${
                  activeDay === d.day ? "block" : "hidden md:block"
                }`}
              >
                {d.touches.map((t, j) => (
                  <div
                    key={j}
                    className={`flex items-center gap-2 rounded-lg border ${d.border} border-opacity-20 ${d.lightBg} px-3 py-2`}
                  >
                    <span className="text-lg">{typeIcons[t.type].icon}</span>
                    <span className="text-xs font-medium text-slate-500 uppercase w-12">
                      {typeIcons[t.type].label}
                    </span>
                    <span className="text-sm text-slate-700">{t.label}</span>
                  </div>
                ))}
              </div>

              {/* Response check */}
              <div className="mt-2 flex items-center gap-2 rounded-md bg-slate-100 px-3 py-1.5 text-xs text-slate-600">
                <span>↩️</span>
                <span>If customer responds → <strong>STOP automation</strong>, rep takes over manually</span>
              </div>
            </div>
          </div>
        ))}

        {/* Newsletter transition */}
        <div className="relative flex gap-4 md:gap-6 pt-2">
          <div className="relative z-10 flex-shrink-0">
            <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-purple-500 text-white font-bold text-sm shadow-md">
              8+
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900">
              Day 8+: Newsletter Transition
            </h3>
            <div className="mt-2 rounded-lg border border-purple-200 bg-purple-50 px-4 py-3">
              <p className="text-sm text-purple-900">
                Lead enters the <strong>Sam Boswell Newsletter</strong> — sends on the <strong>1st and 15th</strong> of each month.
                General brand content, inventory highlights, and community updates. CAN-SPAM compliant with unsubscribe link.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
        {[
          { stat: "7", label: "Day Window", sub: "Then stop" },
          { stat: "5-6", label: "Total Touches", sub: "Maximum" },
          { stat: "38%", label: "Retention Loss", sub: "If >14 days" },
          { stat: "10K", label: "Emails/Month", sub: "Tekion capacity" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-white border border-slate-200 p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-brand-blue">{s.stat}</div>
            <div className="text-sm font-medium text-slate-700">{s.label}</div>
            <div className="text-xs text-slate-400">{s.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
