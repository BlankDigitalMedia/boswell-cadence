export default function QuickReference() {
  return (
    <div className="rounded-2xl border-4 border-brand-blue bg-white p-6 md:p-8 shadow-lg max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 mb-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gold font-bold text-brand-blue text-sm">
            SB
          </div>
          <span className="text-xl font-bold text-brand-blue">Sam Boswell</span>
        </div>
        <h3 className="text-2xl font-bold text-brand-blue">1-3-5-7 Follow-Up</h3>
        <p className="text-sm text-slate-500 mt-1">Staff Quick Reference Card</p>
      </div>

      <div className="border-t-2 border-brand-blue pt-4 space-y-4">
        {/* Cadence */}
        <div className="space-y-2">
          {[
            { day: "DAY 1", action: "Text + Email + Call (within 60 min)", color: "bg-emerald-500" },
            { day: "DAY 3", action: "Text + Email (value prop + video)", color: "bg-blue-500" },
            { day: "DAY 5", action: "Text + Manager Review", color: "bg-amber-500" },
            { day: "DAY 7", action: "Email (final touch) + Assign Lead Stage", color: "bg-red-500" },
            { day: "DAY 8+", action: "→ Newsletter (1st & 15th of month)", color: "bg-purple-500" },
          ].map((d) => (
            <div key={d.day} className="flex items-center gap-3">
              <span className={`inline-block w-16 text-center rounded-md ${d.color} px-2 py-1 text-xs font-bold text-white`}>
                {d.day}
              </span>
              <span className="text-sm text-slate-700">{d.action}</span>
            </div>
          ))}
        </div>

        {/* Stop rule */}
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-center">
          <p className="text-sm font-bold text-red-700">
            IF CUSTOMER RESPONDS → STOP automation.
          </p>
          <p className="text-sm text-red-600">
            Pick up the phone. YOU own it now.
          </p>
        </div>

        {/* Lead stages */}
        <div>
          <h4 className="font-bold text-sm text-slate-700 mb-2">
            LEAD STAGES <span className="font-normal text-slate-500">(assign on Day 7 or when responded)</span>
          </h4>
          <div className="space-y-1.5">
            {[
              { icon: "🔴", name: "HOT", desc: "Buying in 0-7 days. Work daily." },
              { icon: "🟡", name: "WARM", desc: "Interested, 14-30 days. Light touches." },
              { icon: "🔵", name: "JUST BROWSING", desc: "No timeline. Newsletter only." },
            ].map((s) => (
              <div key={s.name} className="flex items-center gap-2 text-sm">
                <span>{s.icon}</span>
                <span className="font-bold text-slate-800 w-28">{s.name}</span>
                <span className="text-slate-600">= {s.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Deal flags */}
        <div>
          <h4 className="font-bold text-sm text-slate-700 mb-2">DEAL FLAGS (post-visit)</h4>
          <div className="flex flex-wrap gap-2">
            {["Credit Challenged", "Missed on Payment", "Lost - Trade Equity", "Lost - Other"].map((f) => (
              <span key={f} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-200 text-center text-xs text-slate-400">
        Sam Boswell Automotive Group — Internal Use Only
      </div>
    </div>
  );
}
