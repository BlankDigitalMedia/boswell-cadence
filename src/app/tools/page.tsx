import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Info, Video, TrendingUp, Bell, Clock, AlertTriangle } from "lucide-react";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

export default function ToolsPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Tools &amp; Integrations
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Tekion tools and integrations that support the lead management process.
          </p>
        </div>
      </section>

      {/* Concierge Tool */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 space-y-8">
          <Card>
            <CardHeader>
              <div className="group flex items-center gap-3" data-section="concierge">
                <Video className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-xl">Concierge Tool</CardTitle>
                <CommentSectionIndicator sectionId="concierge" pageId="/tools" />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Tekion&apos;s digital showroom &mdash; push it early, not just at close
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-sm mb-2">What It Is</h3>
                <p className="text-sm text-muted-foreground">
                  A digital showroom experience that includes credit application, insurance document uploads,
                  driver&apos;s license capture, and digital signatures &mdash; all synced to the dealer side in
                  real-time. It is <strong>not</strong> just for out-of-town deals.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-2">When to Use It</h3>
                <p className="text-sm text-muted-foreground">
                  <strong>As soon as a vehicle of interest is identified</strong> &mdash; whether the customer is
                  internet, phone, or showroom. Do not wait until numbers are agreed. Send the Concierge link
                  early as a value-building tool, not a closing tool.
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Currently, most reps only push Concierge after a deal is agreed. This is backwards &mdash; the
                  digital showroom builds value from the jump and keeps the customer engaged throughout the process.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-2">Boswell Advantage Video</h3>
                <p className="text-sm text-muted-foreground">
                  The Sam Boswell Advantage video (featuring O&apos;Neal) should be embedded in the digital showroom
                  and in the welcome email. The video should be everywhere the customer looks &mdash; digital
                  showroom, welcome email, and follow-up messaging.
                </p>
                <Alert className="mt-3">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertTitle>Action Items</AlertTitle>
                  <AlertDescription>
                    <ul className="list-disc ml-4 mt-1 space-y-1">
                      <li>Brad: Write 15-second script for O&apos;Neal&apos;s welcome video</li>
                      <li>Verify Tekion digital showroom supports embedded video</li>
                      <li>Verify Concierge documents flow correctly to Finance (reported issue from floor)</li>
                    </ul>
                  </AlertDescription>
                </Alert>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-2">How It Connects to the Cadence</h3>
                <p className="text-sm text-muted-foreground">
                  On Day 1, send the Concierge link along with a personalized video message about their vehicle of
                  interest. Frame it as a service: &ldquo;I just wanted to do you the service of giving you access to
                  the digital showroom &mdash; no commitment needed yet.&rdquo;
                </p>
              </div>

              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  The Concierge Tool is most effective when paired with a personal video from the salesperson
                  showing the actual vehicle. Don&apos;t wait for a commitment &mdash; push it early.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* TradePending / TradePinion */}
          <Card>
            <CardHeader>
              <div className="group flex items-center gap-3" data-section="tradepending">
                <TrendingUp className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-xl">TradePending / TradePinion</CardTitle>
                <CommentSectionIndicator sectionId="tradepending" pageId="/tools" />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Automated trade value monitoring and re-engagement
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-sm mb-2">What It Is</h3>
                <p className="text-sm text-muted-foreground">
                  Automated emails showing customers how their current vehicle&apos;s trade-in value is changing
                  over time.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-2">Use Case</h3>
                <p className="text-sm text-muted-foreground">
                  For customers flagged as &ldquo;Lost &ndash; Trade Equity&rdquo; &mdash; they couldn&apos;t agree
                  on trade value. TradePending monitors the market and notifies them when values shift.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-2">Frequency</h3>
                <p className="text-sm text-muted-foreground">Monthly value update emails.</p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-2">Re-Engagement Trigger</h3>
                <p className="text-sm text-muted-foreground">
                  When a customer&apos;s trade value increases by <strong>$1,500 or more</strong> from the original
                  appraisal, send a personalized outreach:
                </p>
                <Card className="mt-3 bg-muted/50">
                  <CardContent className="pt-4">
                    <p className="text-sm italic text-muted-foreground">
                      &ldquo;Good news &mdash; I was looking at current values for your [Trade Vehicle] and the
                      market has shifted in your favor. Want to revisit the numbers?&rdquo;
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Status</AlertTitle>
                <AlertDescription>
                  Integration needs to be configured in Tekion by Brad.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Appointment Confirmation Logic */}
          <Card>
            <CardHeader>
              <div className="group flex items-center gap-3" data-section="appointments">
                <Bell className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-xl">Appointment Confirmation Logic</CardTitle>
                <CommentSectionIndicator sectionId="appointments" pageId="/tools" />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Fixing the current over-messaging problem
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-sm mb-2">Current Problem</h3>
                <p className="text-sm text-muted-foreground">
                  The system sends 3 texts for every appointment &mdash; one at creation, one the day before, and
                  one 2 hours before. When an appointment is made same-day, the customer gets all 3 texts within
                  hours. Additionally, &ldquo;Reply YES to confirm&rdquo; does not actually update the appointment
                  status in Tekion.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-2">Proposed Fix</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Badge variant="secondary" className="mt-0.5 shrink-0">
                      <Clock className="h-3 w-3 mr-1" />
                      &gt;72 hrs
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      Send creation confirmation + night-before reminder + morning-of reminder
                      <span className="font-medium text-foreground"> (3 messages)</span>
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge variant="secondary" className="mt-0.5 shrink-0">
                      <Clock className="h-3 w-3 mr-1" />
                      24–72 hrs
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      Send creation confirmation + morning-of reminder
                      <span className="font-medium text-foreground"> (2 messages)</span>
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Badge variant="secondary" className="mt-0.5 shrink-0">
                      <Clock className="h-3 w-3 mr-1" />
                      &lt;24 hrs
                    </Badge>
                    <p className="text-sm text-muted-foreground">
                      Send morning-of reminder only
                      <span className="font-medium text-foreground"> (1 message)</span>
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  &ldquo;Reply YES&rdquo; should be removed until Tekion can wire it to actually confirm the
                  appointment.
                </p>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  This requires Tekion workflow configuration. Coordinate with Brad.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
