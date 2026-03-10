import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { OctagonAlert, Clock, Phone, Timer, AlertTriangle } from "lucide-react";

export default function QuickReference() {
  return (
    <Card className="print-card border-2 border-brand-red max-w-2xl mx-auto">
      <CardHeader className="text-center pb-2">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red font-bold text-white text-sm">
            SB
          </div>
          <span className="text-xl font-bold text-brand-red">Sam Boswell</span>
        </div>
        <CardTitle className="text-2xl text-brand-red">Lead Management Quick Reference</CardTitle>
        <p className="text-sm text-muted-foreground">Staff Quick Reference Card</p>
      </CardHeader>

      <Separator />

      <CardContent className="pt-4 space-y-5">
        {/* ── Section 1: Response SLA ── */}
        <div>
          <h4 className="font-bold text-sm text-brand-red mb-2 flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            1. RESPONSE SLA
          </h4>
          <div className="space-y-1.5 text-sm">
            <div className="flex items-start gap-2">
              <Badge variant="destructive" className="w-20 justify-center text-xs shrink-0">5 MIN</Badge>
              <span className="text-card-foreground"><strong>Call the lead.</strong> Speed-to-lead is everything.</span>
            </div>
            <div className="flex items-start gap-2">
              <Badge variant="secondary" className="w-20 justify-center text-xs shrink-0">3 MIN</Badge>
              <span className="text-muted-foreground">Auto-reminder if lead unclaimed.</span>
            </div>
            <div className="flex items-start gap-2">
              <Badge variant="secondary" className="w-20 justify-center text-xs shrink-0">5 MIN</Badge>
              <span className="text-muted-foreground">Lead reassigned to next available rep.</span>
            </div>
            <div className="flex items-start gap-2">
              <Badge variant="outline" className="w-20 justify-center text-xs shrink-0">15 MIN</Badge>
              <span className="text-muted-foreground">Manager call task created (escalation).</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2 italic">
            &ldquo;Our job is to help save you the most time and money.&rdquo;
          </p>
        </div>

        <Separator />

        {/* ── Section 2: Lead Stages ── */}
        <div>
          <h4 className="font-bold text-sm text-brand-red mb-2 flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4" />
            2. LEAD STAGES
            <span className="font-normal text-muted-foreground text-xs">(assign on Day 7 or when responded)</span>
          </h4>
          <div className="space-y-1.5 text-sm">
            {[
              { name: "HOT", desc: "0-7 days. Buying soon — work daily.", variant: "destructive" as const },
              { name: "WARM", desc: "14-30 days. Interested — light touches.", variant: "secondary" as const },
              { name: "NURTURE", desc: "No timeline. Newsletter only.", variant: "outline" as const },
              { name: "RE-ENGAGED", desc: "Came back — skip intro, qualify.", variant: "default" as const },
            ].map((s) => (
              <div key={s.name} className="flex items-center gap-2">
                <Badge variant={s.variant} className="w-28 justify-center">{s.name}</Badge>
                <span className="text-muted-foreground">{s.desc}</span>
              </div>
            ))}
          </div>
          <div className="mt-2">
            <p className="text-xs font-semibold text-card-foreground mb-1">Deal Flags (post-visit):</p>
            <div className="flex flex-wrap gap-1.5">
              {["Credit Challenged", "Missed on Payment", "Lost - Trade Equity", "Lost - Other", "Service Deal", "Vehicle Not in Stock", "Payment Deficit"].map((f) => (
                <Badge key={f} variant="outline" className="text-xs">{f}</Badge>
              ))}
            </div>
          </div>
        </div>

        <Separator />

        {/* ── Section 3: 7-Day Lead Automation ── */}
        <div>
          <h4 className="font-bold text-sm text-brand-red mb-2 flex items-center gap-1.5">
            <Timer className="h-4 w-4" />
            3. 7-DAY LEAD AUTOMATION
          </h4>
          <div className="space-y-1.5 text-sm">
            <div className="flex items-start gap-2">
              <Badge variant="destructive" className="w-24 justify-center text-xs shrink-0">DAYS 1-3</Badge>
              <span className="text-card-foreground"><strong>3×3:</strong> Text + Email + Call each day</span>
            </div>
            <div className="flex items-start gap-2">
              <Badge variant="secondary" className="w-24 justify-center text-xs shrink-0">DAYS 4-5</Badge>
              <span className="text-card-foreground"><strong>2×2:</strong> Text + Call/Task each day</span>
            </div>
            <div className="flex items-start gap-2">
              <Badge variant="outline" className="w-24 justify-center text-xs shrink-0">DAYS 6-7</Badge>
              <span className="text-card-foreground"><strong>1×1:</strong> Text or Email each day</span>
            </div>
            <div className="flex items-start gap-2">
              <Badge variant="default" className="w-24 justify-center text-xs shrink-0">DAY 8+</Badge>
              <span className="text-muted-foreground">Newsletter transition (1st &amp; 15th of month)</span>
            </div>
          </div>

          {/* Stop rule */}
          <Alert variant="destructive" className="mt-3">
            <OctagonAlert className="h-4 w-4" />
            <AlertDescription>
              <p className="font-bold">IF CUSTOMER RESPONDS → STOP automation.</p>
              <p className="text-sm">Pick up the phone. YOU own it now.</p>
            </AlertDescription>
          </Alert>
        </div>
      </CardContent>

      <Separator />

      <CardFooter className="justify-center pt-4">
        <p className="text-xs text-muted-foreground">
          Sam Boswell Automotive Group — Internal Use Only
        </p>
      </CardFooter>
    </Card>
  );
}
