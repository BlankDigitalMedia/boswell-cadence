import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Clock, Moon, TrendingUp, AlertTriangle, UserCheck } from "lucide-react";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

export default function RoutingPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Response SLA &amp; Lead Routing
        </h1>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          How leads are assigned, response time expectations, and what happens when
          nobody responds.
        </p>

        <div className="space-y-6">
          {/* Response SLA */}
          <Card data-section="response-sla">
            <CardHeader>
              <div className="group flex items-center gap-2">
                <Clock className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-base">Response SLA</CardTitle>
                <CommentSectionIndicator sectionId="response-sla" pageId="/routing" />
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-brand-red mt-0.5 flex-shrink-0">
                    5 min
                  </span>
                  <span>
                    <strong>Speed-to-lead target.</strong> Every new lead must receive
                    first contact within 5 minutes during business hours. This is the
                    non-negotiable standard.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-brand-red mt-0.5 flex-shrink-0">
                    3 min
                  </span>
                  <span>
                    <strong>Reminder notification.</strong> At 3 minutes, the assigned
                    salesperson receives a notification: &ldquo;You have a lead —
                    handle it now or it will be reassigned.&rdquo;
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-brand-red mt-0.5 flex-shrink-0">
                    5 min
                  </span>
                  <span>
                    <strong>Reassignment.</strong> If the assigned salesperson has not
                    engaged the lead within 5 minutes, the system round-robins it to
                    the next available rep.
                  </span>
                </li>
              </ul>
              <p className="text-xs text-muted-foreground mt-3">
                Pre-made templates are available so reps can respond quickly even if
                they&apos;re slow at composing messages. These SLAs apply to both
                internet and phone leads.
              </p>
            </CardContent>
          </Card>

          {/* Availability */}
          <Card data-section="availability">
            <CardHeader>
              <div className="group flex items-center gap-2">
                <UserCheck className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-base">Availability &amp; Accountability</CardTitle>
                <CommentSectionIndicator sectionId="availability" pageId="/routing" />
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  &#x2022; Salespeople must be <strong>clocked in</strong> to receive
                  leads. If you&apos;re on your day off, you don&apos;t get leads.
                </li>
                <li>
                  &#x2022; If you are with a customer (test drive, showroom), you
                  should be marked <strong>unavailable</strong> so leads go to someone
                  who can respond.
                </li>
                <li>
                  &#x2022; Mathematically, reps will still receive the same volume of
                  leads over time — leads you miss while busy come back to you when
                  others are busy.
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* After-Hours Protocol */}
          <Card data-section="after-hours">
            <CardHeader>
              <div className="group flex items-center gap-2">
                <Moon className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-base">After-Hours Protocol</CardTitle>
                <CommentSectionIndicator sectionId="after-hours" pageId="/routing" />
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  &#x2022; Leads that arrive outside business hours pool until the next
                  morning.
                </li>
                <li>
                  &#x2022; At open of business, the system round-robins pooled leads
                  to available salespeople.
                </li>
              </ul>
              <Alert className="mt-4">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  The Tekion availability / round-robin feature for after-hours leads
                  needs to be tested at the GMC store. Until verified, managers handle
                  overnight lead distribution manually.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Escalation Path */}
          <Card data-section="escalation">
            <CardHeader>
              <div className="group flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-base">Escalation Path</CardTitle>
                <CommentSectionIndicator sectionId="escalation" pageId="/routing" />
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-brand-red mt-0.5 flex-shrink-0">
                    15 min
                  </span>
                  <span>
                    After 3 reassignment cycles (15 minutes total), a{" "}
                    <strong>manager call task is created.</strong> The manager must
                    personally call the lead.
                  </span>
                </li>
              </ul>
              <p className="text-xs text-muted-foreground mt-3">
                All escalation events are logged for performance review. O&apos;Neal
                expects sales managers to make as many calls as the sales team.
              </p>
            </CardContent>
          </Card>

          <Separator />

          {/* Policy alert */}
          <Alert className="border-brand-red">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              SLA policy set by ownership. The <strong>5-minute speed-to-lead</strong> is
              non-negotiable during business hours. Pre-made templates remove the excuse
              of slow typing.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    </section>
  );
}
