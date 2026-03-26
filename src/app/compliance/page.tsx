import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";
import PageHeader from "@/components/PageHeader";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  AlertTriangle,
  BriefcaseBusiness,
  ClipboardPenLine,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";

const sayDoItems = [
  "Daily training held on time every operating day",
  "Phone call recording system actively monitored",
  "Internet leads followed up inside the agreed SLA",
  "No counter-instructions given to the floor staff",
  "Mandate log reviewed and updated weekly",
  "CRM deal duration data reviewed with the team",
];

const rubricDimensions = [
  {
    letter: "F",
    title: "Fear behaviors",
    description:
      "Avoidance of the phone, discomfort with accountability, and passivity when process change is required.",
  },
  {
    letter: "M",
    title: "Mediocrity behaviors",
    description:
      "Acceptance of substandard performance as normal, with low personal standards and weak self-correction.",
  },
  {
    letter: "X",
    title: "Excuse behaviors",
    description:
      "External attribution language that blames leads, systems, or the market rather than ownership of action.",
  },
];

const resistanceTypes = [
  "Type A: Counterprogramming",
  "Type B: Passive obstruction",
  "Type C: Information withholding",
  "Type D: Social undermining",
  "Type E: Direct refusal",
  "Type F: Retroactive reframing",
];

export default function CompliancePage() {
  return (
    <>
      <PageHeader
        title="Compliance & Escalation"
        description="Track behavioral alignment, score FMX patterns, document resistance, and prepare evidence-based escalation."
        accent="gold"
      />

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-5xl space-y-8 px-6">
          <div data-section="say-do-tracker" className="space-y-4">
            <div className="group flex items-center gap-3">
              <ClipboardPenLine className="h-5 w-5 text-brand-red" />
              <h2 className="text-2xl font-bold text-foreground">
                Weekly Say/Do Tracker
              </h2>
              <CommentSectionIndicator
                sectionId="say-do-tracker"
                pageId="/compliance"
              />
            </div>

            <Alert>
              <AlertDescription>
                This tracker compares stated commitments to observed floor behavior.
                Over several weeks it becomes the cleanest evidence record of whether
                alignment is genuine, partial, or deteriorating.
              </AlertDescription>
            </Alert>

            <div className="grid gap-4 md:grid-cols-2">
              {sayDoItems.map((item, index) => (
                <Card key={item} className="!p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <Badge variant="secondary">#{index + 1}</Badge>
                    <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                      Y / N / Partial
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item}</p>
                </Card>
              ))}
            </div>

            <Card className="!p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Say/Do ratio interpretation
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Total observed Yes items count as 1 point and Partial items count as
                    0.5 points before calculating the weekly percentage.
                  </p>
                </div>
                <div className="flex gap-2 text-[10px] uppercase tracking-[0.15em]">
                  <span className="rounded-full bg-green-600/10 px-2 py-1 text-green-700">
                    90–100 strong
                  </span>
                  <span className="rounded-full bg-amber-500/10 px-2 py-1 text-amber-700">
                    70–89 gaps
                  </span>
                  <span className="rounded-full bg-orange-500/10 px-2 py-1 text-orange-700">
                    50–69 warning
                  </span>
                  <span className="rounded-full bg-red-600/10 px-2 py-1 text-red-700">
                    &lt;50 escalate
                  </span>
                </div>
              </div>
            </Card>
          </div>

          <div data-section="behavioral-rubric" className="space-y-4">
            <div className="group flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-brand-red" />
              <h2 className="text-2xl font-bold text-foreground">
                FMX Behavioral Scoring Rubric
              </h2>
              <CommentSectionIndicator
                sectionId="behavioral-rubric"
                pageId="/compliance"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {rubricDimensions.map((dimension) => (
                <Card key={dimension.letter} className="!p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <Badge className="bg-brand-red text-white hover:bg-brand-red/90">
                      {dimension.letter}
                    </Badge>
                    <h3 className="text-base font-semibold text-foreground">
                      {dimension.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {dimension.description}
                  </p>
                  <div className="mt-4 grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((score) => (
                      <div
                        key={score}
                        className="rounded-md border border-border bg-muted/40 py-2 text-center text-xs text-muted-foreground"
                      >
                        {score}
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>

            <Card className="!p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Score weekly based on observable behavior only. Composite averages that do
                not improve across multiple weeks trigger a coaching or performance
                conversation, not a one-off emotional reaction.
              </p>
            </Card>
          </div>

          <div data-section="resistance-log" className="space-y-4">
            <div className="group flex items-center gap-3">
              <ShieldAlert className="h-5 w-5 text-brand-red" />
              <h2 className="text-2xl font-bold text-foreground">
                Resistance Pattern Log
              </h2>
              <CommentSectionIndicator
                sectionId="resistance-log"
                pageId="/compliance"
              />
            </div>

            <div className="grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
              <Card className="!p-5">
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Behavior taxonomy
                </span>
                <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                  {resistanceTypes.map((type) => (
                    <li key={type}>{type}</li>
                  ))}
                </ul>
              </Card>

              <Card className="!p-5">
                <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Required entry fields
                </span>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    "Date and approximate time",
                    "Mandate or directive involved",
                    "Witnesses and setting",
                    "Specific words or actions observed",
                    "Observable floor impact",
                    "Immediate response and follow-up date",
                  ].map((field) => (
                    <div
                      key={field}
                      className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground"
                    >
                      {field}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>

          <div data-section="escalation-brief" className="space-y-4">
            <div className="group flex items-center gap-3">
              <BriefcaseBusiness className="h-5 w-5 text-brand-red" />
              <h2 className="text-2xl font-bold text-foreground">
                DP Direct Escalation Brief
              </h2>
              <CommentSectionIndicator
                sectionId="escalation-brief"
                pageId="/compliance"
              />
            </div>

            <Card className="!p-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Evidence inputs
                  </span>
                  <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <li>Say/Do Tracker average and weekly trend</li>
                    <li>Resistance log entry count and primary type</li>
                    <li>Daily floor report observation pattern</li>
                    <li>Mandate log initiatives currently off track</li>
                    <li>Alignment pulse commitments that remained unmet</li>
                  </ul>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    Resolution options
                  </span>
                  <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <li>Option A: structured performance improvement plan</li>
                    <li>Option B: role restructuring with tighter operating scope</li>
                    <li>Option C: role transition when resistance materially blocks execution</li>
                  </ul>
                </div>
              </div>
            </Card>

            <Alert className="border-brand-red">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                This brief is used only when the evidence pattern is established, not as
                a shortcut around normal operating review. The goal is an evidence-based
                10-minute conversation with the Dealer Principal.
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </section>
    </>
  );
}
