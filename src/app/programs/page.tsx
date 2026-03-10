import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Info, Shield, ArrowUpDown, AlertTriangle } from "lucide-react";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

export default function ProgramsPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Sales Programs
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Key value propositions and programs that differentiate Sam Boswell. These should be woven
            into every customer interaction.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 space-y-8">
          {/* Boswell Advantage */}
          <Card className="border-2 border-brand-red">
            <CardHeader>
              <div className="group flex items-center gap-3" data-section="boswell-advantage">
                <Shield className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-xl">Boswell Advantage</CardTitle>
                <CommentSectionIndicator sectionId="boswell-advantage" pageId="/programs" />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Our primary differentiator &mdash; included with every vehicle
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-sm mb-3">Every Vehicle Includes:</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>&#x2022; Lifetime paint protection</li>
                  <li>&#x2022; Complimentary oil changes</li>
                  <li>&#x2022; Priority service scheduling</li>
                </ul>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-2">Why It Matters</h3>
                <p className="text-sm text-muted-foreground">
                  This is our primary differentiator. It shifts the conversation from price to value.
                  Introduce it on Day 1 (it&apos;s already in the welcome email template) and reinforce
                  on Day 3.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-3">Talking Points for Sales</h3>
                <div className="space-y-2">
                  {[
                    "This is included with every vehicle at no extra cost.",
                    "Our paint protection is lifetime — not 3 years, not 5 years, lifetime.",
                    "You'll never pay for an oil change here.",
                    "When you need service, you get priority scheduling — no waiting.",
                  ].map((point) => (
                    <Card key={point} className="bg-muted/50">
                      <CardContent className="py-3">
                        <p className="text-sm italic text-muted-foreground">
                          &ldquo;{point}&rdquo;
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  A Boswell Advantage video is pending production. Contact marketing for status.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Advanced Equity Program */}
          <Card>
            <CardHeader>
              <div className="group flex items-center gap-3" data-section="equity-program">
                <ArrowUpDown className="h-5 w-5 text-brand-red" />
                <CardTitle className="text-xl">Advanced Equity Program</CardTitle>
                <CommentSectionIndicator sectionId="equity-program" pageId="/programs" />
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                Trade sooner, pay less interest, lower monthly payments
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-sm mb-2">What It Is</h3>
                <p className="text-sm text-muted-foreground">
                  A program that allows customers to trade in their current vehicle before purchasing,
                  resulting in lower interest rates and a faster trade cycle. Customers pay less total
                  interest over the life of the loan.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-2">When to Present It</h3>
                <p className="text-sm text-muted-foreground">
                  Any customer with an existing vehicle who is considering a new purchase. Especially
                  effective for customers who are upside-down on their current loan or want to reduce
                  their monthly payment.
                </p>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-3">How to Present It (Josh&apos;s Word Track)</h3>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <Badge variant="secondary" className="shrink-0 mt-0.5">1</Badge>
                    <div>
                      <p className="text-sm font-medium">Lead with availability</p>
                      <p className="text-sm text-muted-foreground italic">
                        &ldquo;Great news — the vehicle you&apos;re looking at is currently available and ready
                        for immediate delivery.&rdquo;
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Badge variant="secondary" className="shrink-0 mt-0.5">2</Badge>
                    <div>
                      <p className="text-sm font-medium">Announce qualification</p>
                      <p className="text-sm text-muted-foreground italic">
                        &ldquo;While I was at the desk, I had the opportunity to see that you qualify for
                        the Advanced Equity program. What this means is you qualify for a lower interest
                        rate, a faster trade cycle, and you&apos;ll pay less interest through your loan.&rdquo;
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Badge variant="secondary" className="shrink-0 mt-0.5">3</Badge>
                    <div>
                      <p className="text-sm font-medium">Present numbers in this format</p>
                      <p className="text-sm text-muted-foreground">
                        Our Car &rarr; Your Car (trade) &rarr; With Fees &rarr; Trade Payoff &rarr; Initial
                        Investment &rarr; Payment Range
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Badge variant="secondary" className="shrink-0 mt-0.5">4</Badge>
                    <div>
                      <p className="text-sm font-medium">Assumptive close</p>
                      <p className="text-sm text-muted-foreground italic">
                        &ldquo;If I can just get your OK right here and a copy of your insurance card and
                        driver&apos;s license, I&apos;ll get the process going for you.&rdquo;
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Badge variant="secondary" className="shrink-0 mt-0.5">5</Badge>
                    <div>
                      <p className="text-sm font-medium">Comfort close</p>
                      <p className="text-sm text-muted-foreground italic">
                        &ldquo;Would you like a coffee or water while I get the process going?&rdquo;
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-3">Key Talking Points</h3>
                <div className="space-y-2">
                  {[
                    "You can trade in now and start paying a lower rate immediately.",
                    "The faster you trade, the less interest you pay overall.",
                    "We can show you exactly what your current vehicle is worth and what the numbers look like.",
                  ].map((point) => (
                    <Card key={point} className="bg-muted/50">
                      <CardContent className="py-3">
                        <p className="text-sm italic text-muted-foreground">
                          &ldquo;{point}&rdquo;
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-semibold text-sm mb-3">Common Objections &amp; Responses</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-foreground mb-1">
                      &ldquo;I still owe too much on my car.&rdquo;
                    </p>
                    <p className="text-sm text-muted-foreground pl-4 border-l-2 border-brand-red">
                      &ldquo;That&apos;s actually one of the best times to look at Advanced Equity. Let me
                      show you how the numbers work.&rdquo;
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground mb-1">
                      &ldquo;I want to wait until my car is paid off.&rdquo;
                    </p>
                    <p className="text-sm text-muted-foreground pl-4 border-l-2 border-brand-red">
                      &ldquo;I understand that instinct, but you may actually save money by trading sooner.
                      Can I walk you through the math?&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Every salesperson should be comfortable presenting Advanced Equity. If you&apos;re not sure
                  how to present it, ask your sales manager for a walkthrough before your next customer
                  interaction.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
