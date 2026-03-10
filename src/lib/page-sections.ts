export const PAGE_SECTIONS: Record<string, { id: string; label: string }[]> = {
  "/": [
    { id: "core-principles", label: "Core Principles" },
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
};

export function getSectionsForPage(pageId: string) {
  return PAGE_SECTIONS[pageId] ?? [];
}
