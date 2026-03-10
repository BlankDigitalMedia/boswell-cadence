import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info, ArrowRight } from "lucide-react";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

const playbookSections = [
  {
    href: "/cadence",
    title: "Internet Lead Cadence",
    desc: "Days 1-7 follow-up system (3×3 → 2×2 → 1×1) with templates for every touch.",
  },
  {
    href: "/cadence/phone",
    title: "Phone Lead Handling",
    desc: "Separate cadence for inbound phone leads — higher intent, faster response.",
  },
  {
    href: "/routing",
    title: "SLA & Lead Routing",
    desc: "Response time expectations, round-robin reassignment, and after-hours protocol.",
  },
  {
    href: "/stages",
    title: "Lead Stages & Deal Flags",
    desc: "Hot, Warm, and Nurture classifications with deal flag workflows.",
  },
  {
    href: "/newsletter",
    title: "Newsletter & Compliance",
    desc: "Day 8+ newsletter content rotation and CAN-SPAM/TCPA compliance.",
  },
  {
    href: "/tools",
    title: "Tools & Integrations",
    desc: "Concierge Tool, TradePending, and appointment confirmation logic.",
  },
  {
    href: "/programs",
    title: "Sales Programs",
    desc: "Boswell Advantage and Advanced Equity Program — what they are and how to present them.",
  },
  {
    href: "/training",
    title: "Training & Channel Strategy",
    desc: "Training schedule, phone vs. text guidance, and daily scripting practice.",
  },
  {
    href: "/reference",
    title: "Staff Quick Reference",
    desc: "Printable laminate card with the full system at a glance.",
  },
  {
    href: "/commitment",
    title: "Leadership Commitment",
    desc: "Strategic alignment sign-off — Value at Stake and GM acknowledgment.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(230,57,70,0.07),_transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-border bg-muted">
            <span className="text-sm text-muted-foreground">Prepared by</span>
            <span className="text-sm font-bold text-foreground">NE<span className="text-brand-red">X</span>T Consulting</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Lead Management Playbook
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-2">
            Sam Boswell Automotive Group
          </p>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            The complete system for lead follow-up, routing, nurture, and conversion.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Badge variant="secondary" className="text-sm px-4 py-1.5">7-day aggressive cadence</Badge>
            <Badge variant="secondary" className="text-sm px-4 py-1.5">Stop on response</Badge>
            <Badge variant="secondary" className="text-sm px-4 py-1.5">Newsletter nurture</Badge>
            <Badge variant="secondary" className="text-sm px-4 py-1.5">CAN-SPAM &amp; TCPA compliant</Badge>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="group flex items-center gap-2 mb-4" data-section="core-principles">
            <h2 className="text-2xl font-bold text-foreground">Core Principles</h2>
            <CommentSectionIndicator sectionId="core-principles" pageId="/" />
          </div>
          <Alert className="mb-8">
            <Info className="h-4 w-4" />
            <AlertDescription>
              Our team has chosen an aggressive <strong>7-day cadence</strong> (3×3, 2×2, 1×1) to maximize
              engagement while the lead is hot. After Day 7, leads transition to newsletter nurture.
              All messaging steers toward phone conversations — text is a supplement, not a replacement.
            </AlertDescription>
          </Alert>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">The Rules</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>&#x2022; Our cadence standard: 17+ touches across 7 days</li>
                  <li>&#x2022; Customer responds = automation stops</li>
                  <li>&#x2022; Salesperson takes over manually</li>
                  <li>&#x2022; No messages outside 8 AM – 8 PM (TCPA allows 9 PM)</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">The Goal</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>&#x2022; Engage leads before they go cold</li>
                  <li>&#x2022; Build value, not just quote price</li>
                  <li>&#x2022; Introduce the Boswell Advantage early</li>
                  <li>&#x2022; Transition gracefully to newsletter</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">After Day 7</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>&#x2022; Assign lead stage (Hot / Warm / Nurture)</li>
                  <li>&#x2022; Enter Sam Boswell Newsletter</li>
                  <li>&#x2022; Sends 1st and 15th monthly</li>
                  <li>&#x2022; Current Tekion allocation: 10K emails/mo</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Playbook Sections */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="group flex items-center gap-2 mb-6" data-section="playbook-sections">
            <h2 className="text-2xl font-bold text-foreground">Playbook Sections</h2>
            <CommentSectionIndicator sectionId="playbook-sections" pageId="/" />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {playbookSections.map((s) => (
              <Link key={s.href} href={s.href} className="group">
                <Card className="h-full transition-all group-hover:border-brand-red/50 group-hover:bg-muted">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center justify-between">
                      {s.title}
                      <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-brand-red transition-colors" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Notes */}
      <section className="py-12 md:py-16 border-t border-border">
        <div className="mx-auto max-w-4xl px-4">
          <div className="group flex items-center gap-2 mb-6" data-section="implementation">
            <h2 className="text-2xl font-bold text-foreground">Implementation Notes</h2>
            <CommentSectionIndicator sectionId="implementation" pageId="/" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { title: "Tekion Build", text: "Use lead creation time as the trigger. Event-driven triggers are not available. If the workflow builder can't support this natively, build as ad hoc campaigns." },
              { title: "Admin", text: "Brad is the Tekion admin who will configure stages, templates, and automation rules. He is the single point of contact for all CRM configuration." },
              { title: "30-Day Pilot", text: "Sean and Josh will be on the floor collecting data on effectiveness. Track response rates per day across the 7-day cadence to optimize which touches perform best." },
              { title: "Monitoring", text: "Pull unsubscribe rate report weekly. Flag immediately if email unsubscribe rate exceeds 0.5% per send or SMS opt-out rate exceeds 1% per send. Monitor Verizon spam flags on text volume." },
            ].map((n) => (
              <Card key={n.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{n.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{n.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
