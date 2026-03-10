"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import PageShell from "@/components/PageShell";
import EditableLinearCadence, {
  type LinearStepData,
} from "@/components/EditableLinearCadence";
import { AlertTriangle, ArrowDown } from "lucide-react";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

const stages = [
  {
    name: "Hot",
    variant: "destructive" as const,
    timeline: "0-7 days",
    definition:
      "Intent to buy within a week. Engaged, responsive, asking about pricing and availability.",
    cadence: "Salesperson works manually. Daily contact. Always call, don't text.",
  },
  {
    name: "Warm",
    variant: "secondary" as const,
    timeline: "14-30 days",
    definition:
      "Interested but not ready to commit. Has a timeline but it's not immediate.",
    cadence: "See Warm Re-engagement Cadence below.",
  },
  {
    name: "Nurture",
    variant: "outline" as const,
    timeline: "No timeline",
    definition:
      '(Formerly "Just Browsing") Minimal engagement, no clear purchase timeline, or unresponsive after full cadence.',
    cadence: "Newsletter only. Re-evaluate monthly.",
  },
  {
    name: "Re-engaged",
    variant: "default" as const,
    timeline: "Varies",
    definition:
      "Lead responded after the initial cadence ended. They're not new but they're back.",
    cadence:
      "Skip intro touches. Go straight to qualification and appointment setting.",
  },
];

const defaultWarmCadence: LinearStepData[] = [
  {
    day: "Day 10",
    timing: "3 days after stage assignment",
    type: "Text",
    template: `Hey [First Name], just wanted to let you know the [Year Make Model] is still available. If you want to swing by and see it, or hop on a quick call, I'm at [Phone]. - [Salesperson]`,
  },
  {
    day: "Day 17",
    timing: "1 week later",
    type: "Email",
    subject: "New Options at Sam Boswell",
    template: `Hi [First Name], we just got some new inventory in that reminded me of what you were looking at. [Link to similar vehicles]. Give me a call at [Phone] and I can walk you through what's new \u2014 or if you'd like to come in, I'll have everything pulled up and ready.`,
  },
  {
    day: "Day 24",
    timing: "1 week later",
    type: "Text",
    template: `Hi [First Name], checking in one last time before I move you to our monthly newsletter. Give me a ring at [Phone] if you'd like to pick things back up \u2014 I'd love to help. - [Salesperson]`,
  },
];

const defaultCreditCadence: LinearStepData[] = [
  {
    day: "Month 1",
    timing: "Day 14",
    type: "Email",
    subject: "We're Still Here For You, [First Name]",
    template: `Supportive tone. Tips for improving credit standing. "We work with customers in all credit situations and want to help you get into the right vehicle when the time is right."`,
  },
  {
    day: "Month 2",
    timing: "Day 45",
    type: "Text",
    template: `Hey [First Name], just checking in. If your situation has changed or you'd like to explore your options, give me a call at [Phone] \u2014 a quick conversation is all it takes to see where things stand. - [Salesperson]`,
  },
  {
    day: "Month 3",
    timing: "Day 75",
    type: "Email",
    subject: "Ready to Take Another Look?",
    template: `Offer a soft pre-qualification check. "A lot can change in a few months. Call me at [Phone] and we can run through it together in about 5 minutes. If you'd like to come in, even better \u2014 we'll make it easy."`,
  },
];

const dealFlags = [
  {
    flag: "Credit Challenged",
    desc: "Customer didn't qualify. Enters credit-challenged nurture path above.",
  },
  {
    flag: "Missed on Payment",
    desc: "Deal lost by $75/mo or less. Manager review for re-engagement. Math: $75/mo \u00d7 72 months = $5,400 gap. Recoverable via rate changes, incentive updates, or trade value shifts. Review monthly when manufacturer incentives change.",
  },
  {
    flag: "Lost - Trade Equity",
    desc: "Couldn't agree on trade value. Monitor via TradePending for value changes.",
  },
  {
    flag: "Lost - Other",
    desc: "Catch-all for other lost deal reasons.",
  },
  {
    flag: "Service Deal",
    desc: "Customer came in for service, showed sales interest. Route to salesperson for follow-up.",
  },
  {
    flag: "Vehicle Not in Stock",
    desc: "Customer wanted a specific vehicle we didn't have. Monitor incoming inventory and notify when a match arrives.",
  },
  {
    flag: "Payment Deficit",
    desc: "Similar to Missed on Payment but for larger gaps. Track for future incentive programs.",
  },
];

export default function StagesPage() {
  return (
    <PageShell
      title="Lead Stages & Deal Flags"
      description="Assign a lead stage on Day 7 or whenever the customer responds. Phone ups should also be categorized into a stage after the conversation — the stage triggers automated follow-up messaging. Deal flags track post-visit outcomes."
    >
      <div className="space-y-12">
        {/* Lead Stages */}
        <div className="space-y-4">
          <div className="group flex items-center gap-2" data-section="lead-stages">
            <h3 className="text-lg font-semibold text-card-foreground">Lead Stages</h3>
            <CommentSectionIndicator sectionId="lead-stages" pageId="/stages" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {stages.map((s) => (
              <Card key={s.name}>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Badge variant={s.variant} className="text-sm px-3 py-1">
                      {s.name}
                    </Badge>
                  </div>
                  <CardTitle className="text-sm font-normal text-muted-foreground">
                    Timeline: {s.timeline}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-card-foreground">{s.definition}</p>
                  <Separator />
                  <div className="rounded-md bg-muted px-3 py-2">
                    <span className="text-sm font-semibold text-card-foreground">Follow-up: </span>
                    <span className="text-sm text-muted-foreground">{s.cadence}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator />

        {/* Warm Lead Re-engagement Cadence */}
        <div className="space-y-4">
          <div className="group flex items-center gap-2" data-section="warm-cadence">
            <h3 className="text-lg font-semibold text-card-foreground">
              Warm Lead Re-engagement Cadence
            </h3>
            <CommentSectionIndicator sectionId="warm-cadence" pageId="/stages" />
          </div>

          <EditableLinearCadence
            storageKey="warm-lead"
            defaultSteps={defaultWarmCadence}
          />

          {/* Day 30 auto-transition */}
          <div className="flex justify-center py-1">
            <ArrowDown className="h-4 w-4 text-muted-foreground" />
          </div>
          <Card className="border-2 border-primary">
            <CardContent className="pt-4 pb-4 text-center">
              <Badge className="text-sm px-3 py-1 font-bold">Day 30</Badge>
              <p className="text-sm text-muted-foreground mt-2">
                Auto-transition to <strong>Nurture</strong> if no response.
              </p>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Credit-Challenged Nurture Path */}
        <div className="space-y-4">
          <div className="group flex items-center gap-2" data-section="credit-nurture">
            <h3 className="text-lg font-semibold text-card-foreground">
              Credit-Challenged Nurture Path
            </h3>
            <CommentSectionIndicator sectionId="credit-nurture" pageId="/stages" />
          </div>
          <p className="text-sm text-muted-foreground">
            A 90-day cadence for customers who didn&apos;t qualify.
          </p>

          <EditableLinearCadence
            storageKey="credit-nurture"
            defaultSteps={defaultCreditCadence}
            showStopAlert={false}
          />

          <Alert variant="destructive" className="border-amber-200 bg-amber-50 text-amber-900 [&>svg]:text-amber-900">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Tone matters.</AlertTitle>
            <AlertDescription>
              These customers didn&apos;t qualify last time. Be supportive and encouraging, never
              condescending. Frame every message as &quot;we want to help you succeed.&quot;
            </AlertDescription>
          </Alert>
        </div>

        <Separator />

        {/* Deal Flags */}
        <div className="space-y-4">
          <div className="group flex items-center gap-2" data-section="deal-flags">
            <h3 className="text-lg font-semibold text-card-foreground">Deal Flags (Post-Visit)</h3>
            <CommentSectionIndicator sectionId="deal-flags" pageId="/stages" />
          </div>
          <p className="text-sm text-muted-foreground">
            Sales managers update deal flags when checking a customer out of the showroom.
            These flags feed the CRM dashboard pipeline view &mdash; managers can click any
            bucket to see every deal in that category. Accountability check: filter by deals
            checked out in the last 7 days with no deal flag applied.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {dealFlags.map((d) => (
              <Card key={d.flag}>
                <CardContent className="pt-4 pb-4 flex items-start gap-3">
                  <Badge variant="outline" className="flex-shrink-0 mt-0.5">
                    {d.flag}
                  </Badge>
                  <p className="text-xs text-muted-foreground">{d.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
