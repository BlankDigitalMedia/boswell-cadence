const stages = [
  {
    name: "Hot",
    color: "bg-red-500",
    ring: "ring-red-200",
    textColor: "text-red-700",
    bgLight: "bg-red-50",
    timeline: "0-7 days",
    definition: "Intent to buy within a week. Engaged, responsive, asking about pricing and availability.",
    cadence: "Salesperson works manually. Daily contact.",
    icon: "🔴",
  },
  {
    name: "Warm",
    color: "bg-amber-500",
    ring: "ring-amber-200",
    textColor: "text-amber-700",
    bgLight: "bg-amber-50",
    timeline: "14-30 days",
    definition: "Interested but not ready to commit. Engaged in conversation, has a timeline but it's not immediate.",
    cadence: "Lightweight automation: 2-3 touches over 2 weeks.",
    icon: "🟡",
  },
  {
    name: "Just Browsing",
    color: "bg-blue-500",
    ring: "ring-blue-200",
    textColor: "text-blue-700",
    bgLight: "bg-blue-50",
    timeline: "No timeline",
    definition: "Minimal engagement, no clear purchase timeline, or unresponsive after full 1-3-5-7 cadence.",
    cadence: "Newsletter only. Re-evaluate monthly.",
    icon: "🔵",
  },
];

const dealFlags = [
  { flag: "Credit Challenged", desc: "Customer didn't qualify. Nurture with credit coaching content." },
  { flag: "Missed on Payment", desc: "Deal lost by $75/mo or less. Manager review for re-engagement." },
  { flag: "Lost - Trade Equity", desc: "Couldn't agree on trade value. Monitor via TradePinion." },
  { flag: "Lost - Other", desc: "Catch-all for other lost deal reasons." },
];

export default function LeadStages() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
        {stages.map((s) => (
          <div key={s.name} className={`rounded-xl ${s.bgLight} border border-slate-200 p-5 shadow-sm`}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">{s.icon}</span>
              <h3 className={`text-xl font-bold ${s.textColor}`}>{s.name}</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold text-slate-600">Timeline: </span>
                <span className="text-slate-700">{s.timeline}</span>
              </div>
              <p className="text-slate-600">{s.definition}</p>
              <div className={`rounded-md ${s.color} bg-opacity-10 px-3 py-2 mt-3`}>
                <span className="font-semibold text-slate-700">Follow-up: </span>
                <span className="text-slate-600">{s.cadence}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-900 mb-3">Deal Flags (Post-Visit)</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {dealFlags.map((d) => (
            <div key={d.flag} className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
              <span className="text-slate-400 mt-0.5">&#9654;</span>
              <div>
                <div className="font-semibold text-slate-800 text-sm">{d.flag}</div>
                <div className="text-xs text-slate-500 mt-0.5">{d.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
