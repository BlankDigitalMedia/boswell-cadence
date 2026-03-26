import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";
import PageHeader from "@/components/PageHeader";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  CalendarClock,
  ClipboardList,
  Eye,
  Gauge,
  Rows3,
} from "lucide-react";

const mandates = [
  {
    id: "M-01",
    title: "Deal duration tracking",
    owner: "General Manager + CRM Admin",
    behavior:
      "CRM configured with stage timestamps, team trained on logging, and duration reviewed weekly.",
  },
  {
    id: "M-02",
    title: "Daily training cadence",
    owner: "General Manager",
    behavior:
      "15–20 minute session held every operating day with attendance logged and content documented.",
  },
  {
    id: "M-03",
    title: "Phone call recording + scoring",
    owner: "General Manager + BDC Manager",
    behavior:
      "Recording active, sales calls captured, and weekly scoring completed with each rep.",
  },
  {
    id: "M-04",
    title: "Internet lead response SLA",
    owner: "BDC / Internet Manager",
    behavior:
      "All internet leads receive a personalized first response inside the agreed response window.",
  },
];

const metrics = [
  "Internet leads received",
  "Total outbound calls made",
  "Appointments set and shown",
  "Internet-sourced units sold",
  "CRM entries logged same-day",
  "Follow-up tasks completed",
];

const pulseAgenda = [
  "00:00–02:00 Opening and purpose statement",
  "02:00–06:00 Mandate log review by current RAG status",
  "06:00–12:00 Say/Do ratio review and evidence check",
  "12:00–16:00 Floor metrics and FMX rubric highlights",
  "16:00–19:00 Commitments for next week from DP, General Manager, and NEXT Consulting",
  "19:00–20:00 Read-back recap and distribution plan",
];

const weekHeaders = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];

export default function VisibilityPage() {
  return (
    <>
      <PageHeader
        title="Mandates & Visibility"
        description="Operating rhythm for directive tracking, daily floor reporting, weekly pulse review, and 90-day visibility."
        accent="blue"
      />

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-5xl space-y-8 px-6">
          <div data-section="mandate-log" className="space-y-4">
            <div className="group flex items-center gap-3">
              <ClipboardList className="h-5 w-5 text-brand-red" />
              <h2 className="text-2xl font-bold text-foreground">
                Initiative Mandate Log
              </h2>
              <CommentSectionIndicator sectionId="mandate-log" pageId="/visibility" />
            </div>

            <Alert>
              <AlertDescription>
                The mandate log is the running register of every approved directive.
                Update it weekly, review it in the pulse meeting, and escalate when a
                mandate remains amber or red across consecutive reviews.
              </AlertDescription>
            </Alert>

            <div className="grid gap-4 md:grid-cols-2">
              {mandates.map((mandate) => (
                <Card key={mandate.id} className="!p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <Badge variant="secondary">{mandate.id}</Badge>
                    <div className="flex gap-2 text-[10px] uppercase tracking-[0.15em]">
                      <span className="rounded-full bg-green-600/10 px-2 py-1 text-green-700">
                        On track
                      </span>
                      <span className="rounded-full bg-amber-500/10 px-2 py-1 text-amber-700">
                        At risk
                      </span>
                      <span className="rounded-full bg-red-600/10 px-2 py-1 text-red-700">
                        Off track
                      </span>
                    </div>
                  </div>
                  <h3 className="text-base font-semibold text-foreground">
                    {mandate.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    Owner: {mandate.owner}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {mandate.behavior}
                  </p>
                  <div className="mt-4 grid grid-cols-6 gap-2">
                    {weekHeaders.slice(0, 6).map((week) => (
                      <div
                        key={week}
                        className="rounded-md border border-dashed border-border px-2 py-2 text-center text-xs text-muted-foreground"
                      >
                        {week}
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div data-section="daily-visibility" className="space-y-4">
            <div className="group flex items-center gap-3">
              <Eye className="h-5 w-5 text-brand-red" />
              <h2 className="text-2xl font-bold text-foreground">
                Daily Floor Visibility Report
              </h2>
              <CommentSectionIndicator
                sectionId="daily-visibility"
                pageId="/visibility"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
              <Card className="!p-5">
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Required daily fields
                </span>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {metrics.map((metric) => (
                    <div
                      key={metric}
                      className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground"
                    >
                      {metric}
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="!p-5">
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Daily compliance checks
                </span>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  <li>Training held on time and without interruption</li>
                  <li>Leads handled inside the agreed SLA</li>
                  <li>Appointments and CRM activity logged same-day</li>
                  <li>General Manager reinforced rather than diluted the process</li>
                  <li>No mandate-contrary instructions were observed</li>
                </ul>
                <div className="mt-4 rounded-lg bg-brand-dark px-4 py-4 text-white">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/50">
                    Day rating
                  </p>
                  <p className="mt-2 text-sm text-white/80">
                    1 Off track · 2 Struggling · 3 Adequate · 4 Strong · 5 Exceptional
                  </p>
                </div>
              </Card>
            </div>
          </div>

          <div data-section="alignment-pulse" className="space-y-4">
            <div className="group flex items-center gap-3">
              <CalendarClock className="h-5 w-5 text-brand-red" />
              <h2 className="text-2xl font-bold text-foreground">
                Weekly Alignment Pulse
              </h2>
              <CommentSectionIndicator
                sectionId="alignment-pulse"
                pageId="/visibility"
              />
            </div>

            <Card className="!p-6">
              <div className="mb-4 flex items-center gap-2">
                <Badge variant="secondary">20-minute standing meeting</Badge>
                <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  DP chairs, NEXT Consulting facilitates
                </span>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {pulseAgenda.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div data-section="scorecard" className="space-y-4">
            <div className="group flex items-center gap-3">
              <Gauge className="h-5 w-5 text-brand-red" />
              <h2 className="text-2xl font-bold text-foreground">
                90-Day Compliance Scorecard
              </h2>
              <CommentSectionIndicator sectionId="scorecard" pageId="/visibility" />
            </div>

            <Card className="overflow-x-auto !p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    12-week rolling view
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Enter G, A, R, or — each week to keep a single visible source of
                    truth for the engagement.
                  </p>
                </div>
                <div className="flex gap-2 text-[10px] uppercase tracking-[0.15em]">
                  <span className="rounded-full bg-green-600/10 px-2 py-1 text-green-700">
                    G
                  </span>
                  <span className="rounded-full bg-amber-500/10 px-2 py-1 text-amber-700">
                    A
                  </span>
                  <span className="rounded-full bg-red-600/10 px-2 py-1 text-red-700">
                    R
                  </span>
                  <span className="rounded-full bg-slate-500/10 px-2 py-1 text-slate-700">
                    —
                  </span>
                </div>
              </div>
              <div className="min-w-[780px]">
                <div className="grid grid-cols-[1.3fr_1fr_repeat(8,minmax(0,1fr))] gap-2 text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  <div>Initiative</div>
                  <div>Owner</div>
                  {weekHeaders.map((week) => (
                    <div key={week} className="text-center">
                      {week}
                    </div>
                  ))}
                </div>
                <div className="mt-3 space-y-2">
                  {mandates.map((mandate) => (
                    <div
                      key={mandate.id}
                      className="grid grid-cols-[1.3fr_1fr_repeat(8,minmax(0,1fr))] gap-2 rounded-lg border border-border bg-muted/30 px-3 py-3 text-sm text-muted-foreground"
                    >
                      <div className="font-medium text-foreground">{mandate.title}</div>
                      <div>{mandate.owner}</div>
                      {weekHeaders.map((week) => (
                        <div
                          key={`${mandate.id}-${week}`}
                          className="flex items-center justify-center rounded-md border border-dashed border-border px-2 py-1"
                        >
                          ·
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="!p-5">
              <div className="mb-3 flex items-center gap-2">
                <Rows3 className="h-4 w-4 text-brand-red" />
                <h3 className="text-base font-semibold text-foreground">
                  Weekly health snapshot
                </h3>
              </div>
              <div className="grid gap-3 md:grid-cols-4">
                {["Monitor", "Converse", "Escalate", "Reset"].map((action) => (
                  <div
                    key={action}
                    className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground"
                  >
                    <span className="block text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                      Action
                    </span>
                    <span className="mt-2 block font-medium text-foreground">{action}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
