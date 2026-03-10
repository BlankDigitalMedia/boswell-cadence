import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Info, Phone, MessageSquare, AlertTriangle, Calendar, Users } from "lucide-react";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

export default function TrainingPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Training &amp; Channel Strategy
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Training schedule, phone skills development, and guidance on when to call vs. text.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 space-y-8">
          {/* Training Schedule */}
          <Card>
            <CardHeader>
              <div className="group flex items-center gap-3" data-section="schedule">
                <Calendar className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-xl">Training Schedule</CardTitle>
                <CommentSectionIndicator sectionId="schedule" pageId="/training" />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Daily training rollout plan for all sales staff
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  30 minutes daily
                </Badge>
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  Mandatory
                </Badge>
              </div>

              <div>
                <h3 className="font-semibold text-sm mb-3">Topics Covered</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>&#x2022; Road to the Sale (17-step in-store process)</li>
                  <li>&#x2022; Meet-and-greet process</li>
                  <li>&#x2022; Phone scripts and call handling</li>
                  <li>&#x2022; Trial closes and assumptive closing techniques</li>
                  <li>&#x2022; &ldquo;I have to think about it&rdquo; &mdash; the 4 Things (Product, Place, Person, Price)</li>
                  <li>&#x2022; &ldquo;Talk to my spouse&rdquo; &mdash; isolate car vs. money</li>
                  <li>&#x2022; Advanced Equity presentation</li>
                  <li>&#x2022; Vehicle walkaround technique</li>
                  <li>&#x2022; Boswell Advantage presentation</li>
                </ul>
              </div>

              <Separator />

              <div className="flex items-start gap-3">
                <Users className="h-4 w-4 text-brand-red mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  Coordinated by <strong>Josh</strong> and <strong>Sean</strong>. Floor coverage must be
                  maintained during training rotations &mdash; stagger schedules accordingly.
                </p>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Training is non-optional. Attendance is tracked.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Road to the Sale */}
          <Card>
            <CardHeader>
              <div className="group flex items-center gap-3" data-section="road-to-sale">
                <Info className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-xl">Road to the Sale (In-Store Framework)</CardTitle>
                <CommentSectionIndicator sectionId="road-to-sale" pageId="/training" />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Josh&apos;s 17-step process &mdash; the framework every rep follows once the customer walks in
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <ol className="space-y-3 text-sm">
                {[
                  { step: "Meet & Greet", note: "\"Welcome to Sam Boswell! Did you stop by for our big sale, or did you see something online?\" \u2192 Verify e-lead \u2192 \"Well my job is to save you the most time and money as possible, would you allow me to do that for you today?\"" },
                  { step: "Fact Find", note: "Utilize the cheat sheet" },
                  { step: "Product Selection", note: "Car they want + alternatives" },
                  { step: "Presentation / Walk Around", note: null },
                  { step: "Demo Drive", note: "1st Trial Close \u2014 pull to buyer\u2019s parking spot. Rebuttal: \"Well of course \u2014 I wouldn\u2019t want you to unless it was the best deal for you. Let\u2019s go talk more and continue the paperwork.\"", highlight: true },
                  { step: "Trade Walk", note: "With customer, use KBB, build value. 2nd Trial Close: \"Have you decided who would be on the title?\"", highlight: true },
                  { step: "Service Walk", note: "Affirms commitment to product & service (Boswell Advantage)" },
                  { step: "Write Up", note: "Manila folder, cover sheet, license, insurance, CarFax" },
                  { step: "Overcome Objections", note: "First pencil \u2014 use the 4 Things framework" },
                  { step: "Summary Close of Objections", note: null },
                  { step: "Negotiate & Close", note: "Possible second pencil. Use small numbers technique." },
                  { step: "Wrap Up Paperwork", note: null },
                  { step: "Intro to F&I", note: null },
                  { step: "Pre-Delivery", note: "Clean, gas, tags" },
                  { step: "Delivery", note: "OnStar registration" },
                  { step: "Follow Up", note: null },
                  { step: "REPEAT", note: null },
                ].map((item, i) => (
                  <li key={i} className={`flex gap-3 ${item.highlight ? "bg-brand-red/5 rounded-lg p-3 -mx-3" : ""}`}>
                    <Badge variant={item.highlight ? "default" : "secondary"} className="shrink-0 mt-0.5 h-6 w-6 flex items-center justify-center text-xs">
                      {i + 1}
                    </Badge>
                    <div>
                      <span className="font-medium text-foreground">{item.step}</span>
                      {item.note && (
                        <p className="text-muted-foreground mt-0.5 text-sm">{item.note}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {/* Objection Handling */}
          <Card>
            <CardHeader>
              <div className="group flex items-center gap-3" data-section="objection-handling">
                <AlertTriangle className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-xl">Objection Handling (Josh&apos;s Frameworks)</CardTitle>
                <CommentSectionIndicator sectionId="objection-handling" pageId="/training" />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Two core frameworks for the most common objections
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* I have to think about it */}
              <div>
                <h3 className="font-semibold text-sm mb-3">&ldquo;I have to think about it.&rdquo;</h3>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground italic border-l-2 border-brand-red pl-4">
                    &ldquo;I completely understand — it is a big decision. Would 3 days be long enough? ...
                    What we&apos;ve noticed is that it usually boils down to 4 things:&rdquo;
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {[
                      { label: "Product", question: "Does this vehicle fit all the wants and needs you were looking for?" },
                      { label: "Place", question: "Can you see our service dept and all of us here taking care of you after the sale?" },
                      { label: "Person", question: "Have I done anything to upset you or not answer any questions?" },
                      { label: "Price", question: "And by price it usually means budget. So how close to the payment were you thinking?" },
                    ].map((item) => (
                      <Card key={item.label} className="bg-muted/50">
                        <CardContent className="py-3">
                          <p className="text-sm font-semibold text-brand-red mb-1">{item.label}</p>
                          <p className="text-sm text-muted-foreground italic">&ldquo;{item.question}&rdquo;</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Small numbers technique:</strong> When negotiating, use small increments
                      ($445? $440?) — it doesn&apos;t feel like big movement to the customer.
                    </AlertDescription>
                  </Alert>
                </div>
              </div>

              <Separator />

              {/* Talk to my spouse */}
              <div>
                <h3 className="font-semibold text-sm mb-3">&ldquo;I need to talk to my spouse.&rdquo;</h3>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground italic border-l-2 border-brand-red pl-4">
                      &ldquo;I completely understand — it is a big decision. But what if they say no?&rdquo;
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong>Isolate:</strong> &ldquo;Would they be saying no to the car or the money?&rdquo;
                    </p>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Card className="bg-muted/50">
                      <CardContent className="py-3">
                        <p className="text-sm font-semibold text-brand-red mb-1">If money</p>
                        <p className="text-sm text-muted-foreground">
                          Narrow: Is it the down payment, the monthly, or the total?
                        </p>
                      </CardContent>
                    </Card>
                    <Card className="bg-muted/50">
                      <CardContent className="py-3">
                        <p className="text-sm font-semibold text-brand-red mb-1">If car</p>
                        <p className="text-sm text-muted-foreground italic">
                          &ldquo;That&apos;s an easy fix — is it the color, the options? If you could wave a
                          magic wand, what would you change?&rdquo;
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  <p className="text-sm text-muted-foreground italic border-l-2 border-brand-red pl-4">
                    Close: &ldquo;Besides that, is there anything else stopping us from earning your business today?&rdquo;
                  </p>
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Always go for the commitment NOW.</strong> The goal is to resolve the objection
                      in the store, not send them home to &ldquo;think about it.&rdquo;
                    </AlertDescription>
                  </Alert>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Phone vs. Text Channel Guidance */}
          <div data-section="channel-guidance">
            <div className="group flex items-center gap-2 mb-4">
              <h2 className="text-xl font-bold text-foreground">Phone vs. Text Channel Guidance</h2>
              <CommentSectionIndicator sectionId="channel-guidance" pageId="/training" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {/* Always Call */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-brand-red" />
                    <CardTitle className="text-base">Phone First — Always</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>&#x2022; Day 1 first contact — <strong>call within 5 minutes</strong> of lead creation</li>
                    <li>&#x2022; Hot leads (daily contact should be by phone)</li>
                    <li>&#x2022; Any customer who previously called in</li>
                    <li>&#x2022; Delivering pricing, deal numbers, or financial details</li>
                    <li>&#x2022; When a customer responds to any message</li>
                    <li>&#x2022; Overcoming objections or closing</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-3 italic">
                    All texts and emails should steer toward a phone conversation — never ask for a text reply.
                    Say &ldquo;Let&apos;s hop on a quick call&rdquo; instead of &ldquo;Reply to this message.&rdquo;
                  </p>
                </CardContent>
              </Card>

              {/* Text Role */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-brand-red" />
                    <CardTitle className="text-base">Text = Supplement, Not Replacement</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>&#x2022; Automated cadence touches (always steer to phone)</li>
                    <li>&#x2022; Appointment confirmations and reminders</li>
                    <li>&#x2022; After-hours acknowledgment (&ldquo;Got your message, will call tomorrow&rdquo;)</li>
                    <li>&#x2022; Post-call summary or follow-up link</li>
                    <li>&#x2022; Warm re-engagement (Day 10 check-in)</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-3 italic">
                    Every text should include a call-to-action that moves the customer to a phone call,
                    not an extended text thread.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Channel Balance */}
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Internal CRM data shows text volume significantly outpacing phone calls across the team.
              Phone calls convert significantly better for automotive sales. If you&apos;re texting deal
              numbers instead of calling, you&apos;re leaving deals on the table.{" "}
              <strong>Boswell Policy: Always call first. Text is a supplement, not a replacement.</strong>
            </AlertDescription>
          </Alert>

          {/* No Deal Numbers via Text */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-base">
                  Boswell Policy: No Financial Details via Text
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Never send deal numbers, payment quotes, or pricing via text. Always deliver financial
                details by phone or in person. This prevents misunderstandings and gives you the chance
                to explain the value behind the numbers.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
