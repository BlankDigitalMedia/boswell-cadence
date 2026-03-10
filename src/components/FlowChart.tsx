"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Mail } from "lucide-react";
import EditableCadence, { type DayData } from "@/components/EditableCadence";

const defaultDays: DayData[] = [
  {
    day: 1,
    label: "First Contact (3×3)",
    variant: "default",
    touches: [
      {
        type: "text",
        label: "Auto-text from salesperson",
        template: `Hi [First Name], this is [Salesperson] at Sam Boswell! Thanks for your interest in the [Year Make Model]. My job is to help save you the most time and money — I'm going to give you a call shortly to go over everything.

P.S. — Save our number so you don't miss it: [Store Phone Number]`,
      },
      {
        type: "email",
        label: "Welcome + Boswell Advantage intro",
        subject: "Welcome to Sam Boswell — Let's Find Your Perfect Vehicle",
        template: `Hi [First Name],

Thanks for reaching out to Sam Boswell. I saw you were looking at the [Year Make Model] and I wanted to personally connect.

At Sam Boswell, every vehicle comes with the Boswell Advantage:

  \u2022 Lifetime paint protection
  \u2022 Complimentary oil changes
  \u2022 Priority service scheduling

These are included because we believe in taking care of our customers long after the sale — not just during it.

One of our core beliefs is that it's simply our job to help save you the most time and money possible. The best way to make sure we find the right fit is a quick phone call — I'll be reaching out shortly, or you can call me directly at [Phone].

Looking forward to connecting,

[Salesperson Name]
Sam Boswell Automotive
[Phone] | [Email]`,
      },
      {
        type: "call",
        label: "Phone call within 5 minutes",
        template: `PHONE SCRIPT:

"Hi [First Name], this is [Salesperson] over at Sam Boswell. I saw you were looking at the [Year Make Model] and wanted to reach out personally. Do you have a quick minute?"

VALUE PROP: "One of our core beliefs here at Sam Boswell is it's simply our job to help save you the most time and money possible. I've got the vehicle pulled up — would you allow me to help you with that today?"

GOAL: Build rapport, ask 2-3 qualifying questions, set an appointment.

CLOSE: "I'd love to get this pulled up and ready for you — are you going to be the only one driving it, or will someone else want to take a look too?"

BOSWELL POLICY: Do not quote numbers on the first call. Focus on understanding their needs and getting them to the dealership.`,
      },
    ],
  },
  {
    day: 2,
    label: "Day 2 (3×3)",
    variant: "default",
    touches: [
      {
        type: "text",
        label: "Check-in + confirm number saved",
        template: `Hey [First Name], just wanted to check in and make sure you had my number saved. I'm going to try to reach out to you here in a little bit to go over the [Year Make Model]. Give me a ring at [Phone] if you beat me to it. - [Salesperson]`,
      },
      {
        type: "call",
        label: "Phone call attempt #1",
        template: `PHONE SCRIPT:

"Hi [First Name], this is [Salesperson] at Sam Boswell — I reached out yesterday about the [Year Make Model]. I wanted to see if you had a few minutes — would you allow me to help save you the most time and money on this?"

GOAL: Get the conversation going. Ask qualifying questions, set appointment.`,
      },
      {
        type: "call",
        label: "Phone call attempt #2 (later in day)",
        template: `SECOND ATTEMPT — try different time of day.

"Hey [First Name], [Salesperson] again from Sam Boswell. Wanted to try you one more time today — when you have a minute, give me a ring at [Phone]. I'd love to help you with the [Year Make Model]."

If voicemail: leave a brief, friendly message with your name, dealership, and direct number.`,
      },
    ],
  },
  {
    day: 3,
    label: "Day 3 (3×3)",
    variant: "default",
    touches: [
      {
        type: "text",
        label: "Value-driven text",
        template: `Hey [First Name], I had some interesting info come up about the [Year Make Model]. Feel free to give me a call when you have a minute — [Phone]. My job is to help save you the most time and money on this. - [Salesperson]`,
      },
      {
        type: "call",
        label: "Phone call attempt",
        template: `PHONE SCRIPT:

"Hi [First Name], this is [Salesperson] at Sam Boswell. I've been trying to connect with you about the [Year Make Model]. Give me a call back at [Phone] — I only need about 5 minutes and I think you'll be glad you did."

GOAL: Get a callback. If they answer, qualify and set an appointment.`,
      },
      {
        type: "email",
        label: "Boswell Advantage video + value prop",
        subject: "What Makes Sam Boswell Different",
        template: `Hi [First Name],

I wanted to follow up and share a quick look at what sets us apart. Every vehicle at Sam Boswell includes the Boswell Advantage — our commitment to protecting your investment from day one.

[VIDEO PENDING — contact marketing to produce Boswell Advantage video]

Watch this 2-minute video to see what's included and why our customers tell us it was the best decision they made.

Our job here is to help save you the most time and money possible. The best way to do that is a quick phone call — when can we make that happen?

Talk soon,

[Salesperson Name]
Sam Boswell Automotive
[Phone] | [Email]`,
      },
    ],
  },
  {
    day: 4,
    label: "Day 4 (2×2)",
    variant: "secondary",
    touches: [
      {
        type: "text",
        label: "Soft check-in",
        template: `[First Name], the [Year Make Model] you were looking at is still available. I'd love to go over some options to help save you time and money — when's a good time for a quick call? - [Salesperson]`,
      },
      {
        type: "call",
        label: "Phone call attempt",
        template: `PHONE SCRIPT:

"Hi [First Name], [Salesperson] from Sam Boswell. Just a quick follow-up on the [Year Make Model]. I want to make sure you've got all the info you need. Do you have a couple minutes?"

CLOSE: "I'd love to get this one pulled up and ready for you — will it just be you coming in, or will you be bringing someone along?"

GOAL: Get them talking. Qualify and close for a store visit.`,
      },
    ],
  },
  {
    day: 5,
    label: "Day 5 (2×2)",
    variant: "secondary",
    touches: [
      {
        type: "text",
        label: "Urgency / availability update",
        template: `[First Name], wanted to give you a heads up — we've had some interest in the [Year Make Model] you were looking at. Give me a call at [Phone] — I can have it pulled up and ready for you to see. - [Salesperson]`,
      },
      {
        type: "task",
        label: "Manager reviews lead status",
        template: `MANAGER TASK (auto-created):

"Review lead [First Name Last Name] — no response after 5 days. Evaluate lead quality and next steps."

OPTIONS:
  \u2022 Attempt personal manager call
  \u2022 Reassign to another rep
  \u2022 Confirm vehicle of interest is still available
  \u2022 Let cadence continue to Day 7`,
      },
    ],
  },
  {
    day: 6,
    label: "Day 6 (1×1)",
    variant: "outline",
    touches: [
      {
        type: "text",
        label: "Value-driven check-in",
        template: `Hey [First Name], just wanted to touch base one more time about the [Year Make Model]. Our job is to help save you the most time and money when you're ready. If you want to hop on a quick call, I'm at [Phone] — even 5 minutes and I can make sure you've got everything you need before someone else grabs it. - [Salesperson]`,
      },
    ],
  },
  {
    day: 7,
    label: "Day 7 — Final Touch (1×1)",
    variant: "destructive",
    touches: [
      {
        type: "email",
        label: '"Door is always open" farewell',
        subject: "Still Here If You Need Us, [First Name]",
        template: `Hi [First Name],

I know life gets busy, so I'll keep this short.

If the timing isn't right for a new vehicle right now, that's completely okay. When you are ready, my door is always open and I'll make sure you get my best attention.

In the meantime, I'll keep you in the loop on any deals or inventory that might catch your eye through our newsletter.

If anything changes or you want to pick up where we left off, call me directly at [Phone]. If you'd like to come see anything in person, I'll make sure we have it ready and respect your time.

All the best,

[Salesperson Name]
Sam Boswell Automotive
[Phone] | [Email]`,
      },
      {
        type: "task",
        label: "Assign lead stage: Hot / Warm / Nurture",
        template: `SALESPERSON TASK (auto-created):

"Assign [First Name Last Name] a lead stage based on your interactions."

STAGE GUIDE:
  \ud83d\udd34 HOT — They engaged, asked questions, showed intent. Buying in 0-7 days.
  \ud83d\udfe1 WARM — They responded but aren't ready. Timeline is 14-30 days.
  \ud83d\udd35 NURTURE — No engagement after full cadence. Newsletter only.

This must be completed before end of day. Lead transitions to newsletter after assignment.`,
      },
    ],
  },
];

export default function FlowChart() {
  return (
    <div className="space-y-6">
      <EditableCadence storageKey="internet-lead" defaultSteps={defaultDays} />

      {/* Newsletter transition */}
      <Card className="border-2 border-primary">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-3">
            <Badge className="text-sm px-3 py-1 font-bold">Day 8+</Badge>
            <CardTitle className="text-base">Newsletter Transition</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <Alert>
            <Mail className="h-4 w-4" />
            <AlertDescription>
              Lead enters the <strong>Sam Boswell Newsletter</strong> — sends on the <strong>1st and 15th</strong> of each month.
              General brand content, inventory highlights, and community updates. CAN-SPAM compliant with unsubscribe link.
              Plus a monthly <strong>specials text</strong> and a monthly <strong>specials email</strong> (manufacturer rebates &amp; offers).
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      <Separator />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { stat: "7", label: "Day Window", sub: "Active cadence" },
          { stat: "17+", label: "Total Touches", sub: "Days 1-7 combined" },
          { stat: "10K", label: "Emails/Month", sub: "Current Tekion allocation" },
        ].map((s) => (
          <Card key={s.label} className="text-center">
            <CardContent className="pt-4 pb-3">
              <div className="text-2xl font-bold text-brand-red">{s.stat}</div>
              <div className="text-sm font-medium text-card-foreground">{s.label}</div>
              <div className="text-xs text-muted-foreground">{s.sub}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
