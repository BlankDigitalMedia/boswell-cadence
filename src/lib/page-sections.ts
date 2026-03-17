export const PAGE_SECTIONS: Record<string, { id: string; label: string }[]> = {
  "/": [
    { id: "core-principles", label: "Internet Lead Follow-Up Snapshot" },
    { id: "playbook-sections", label: "Playbook Sections" },
    { id: "implementation", label: "Implementation Notes" },
  ],
  "/cadence": [{ id: "flowchart", label: "1-3-5-7 Cadence" }],
  "/cadence/phone": [
    { id: "answered", label: "Call Answered" },
    { id: "missed", label: "Call Missed" },
    { id: "channel-guidance", label: "Phone vs Text" },
  ],
  "/routing": [
    { id: "response-sla", label: "Response SLA" },
    { id: "after-hours", label: "After-Hours Protocol" },
    { id: "escalation", label: "Escalation Path" },
  ],
  "/stages": [
    { id: "lead-stages", label: "Lead Stages" },
    { id: "warm-cadence", label: "Warm Re-engagement" },
    { id: "credit-nurture", label: "Credit-Challenged Nurture" },
    { id: "deal-flags", label: "Deal Flags" },
  ],
  "/newsletter": [
    { id: "content-rotation", label: "Content Rotation" },
    { id: "compliance", label: "CAN-SPAM/TCPA Compliance" },
  ],
  "/tools": [
    { id: "concierge", label: "Concierge Tool" },
    { id: "tradepending", label: "TradePending" },
    { id: "appointments", label: "Appointment Confirmation" },
  ],
  "/programs": [
    { id: "boswell-advantage", label: "Boswell Advantage" },
    { id: "equity-program", label: "Advanced Equity Program" },
  ],
  "/training": [
    { id: "schedule", label: "Training Schedule" },
    { id: "channel-guidance", label: "Channel Guidance" },
  ],
  "/reference": [
    { id: "quick-ref", label: "Quick Reference Card" },
  ],
  "/alignment": [
    { id: "charter-overview", label: "Charter Overview" },
    { id: "ownership-table", label: "Initiative Ownership Table" },
    { id: "behavioral-commitments", label: "Behavioral Commitments" },
    { id: "sign-offs", label: "Sign-Offs" },
  ],
  "/visibility": [
    { id: "mandate-log", label: "Initiative Mandate Log" },
    { id: "daily-visibility", label: "Daily Floor Visibility Report" },
    { id: "alignment-pulse", label: "Weekly Alignment Pulse" },
    { id: "scorecard", label: "90-Day Compliance Scorecard" },
  ],
  "/compliance": [
    { id: "say-do-tracker", label: "Weekly Say/Do Tracker" },
    { id: "behavioral-rubric", label: "FMX Behavioral Scoring Rubric" },
    { id: "resistance-log", label: "Resistance Pattern Log" },
    { id: "escalation-brief", label: "DP Direct Escalation Brief" },
  ],
};

// Page display names for the panel header
export const PAGE_NAMES: Record<string, string> = {
  "/": "Overview",
  "/cadence": "Internet Cadence",
  "/cadence/phone": "Phone Leads",
  "/routing": "SLA & Routing",
  "/stages": "Lead Stages",
  "/newsletter": "Newsletter",
  "/tools": "Tools",
  "/programs": "Programs",
  "/training": "Training",
  "/reference": "Quick Ref",
  "/alignment": "General Manager Charter",
  "/visibility": "Visibility",
  "/compliance": "Compliance",
};

export function getSectionsForPage(pageId: string) {
  return PAGE_SECTIONS[pageId] ?? [];
}
