import Nav from "@/components/Nav";
import FlowChart from "@/components/FlowChart";
import TemplateCard from "@/components/TemplateCard";
import Newsletter from "@/components/Newsletter";
import LeadStages from "@/components/LeadStages";
import QuickReference from "@/components/QuickReference";

const templates = [
  {
    day: 1,
    type: "text" as const,
    label: "Instant Auto-Text",
    color: "border-emerald-300",
    content: `Hi [First Name], this is [Salesperson] at Sam Boswell! Thanks for your interest in the [Year Make Model]. I'd love to help you find the right vehicle — what questions can I answer for you?`,
  },
  {
    day: 1,
    type: "email" as const,
    label: "Welcome Email",
    subject: "Welcome to Sam Boswell — Let's Find Your Perfect Vehicle",
    color: "border-emerald-300",
    content: `Hi [First Name],

Thanks for reaching out to Sam Boswell. I saw you were looking at the [Year Make Model] and I wanted to personally connect.

At Sam Boswell, every vehicle comes with the Boswell Advantage:

  \u2022 Lifetime paint protection
  \u2022 Complimentary oil changes
  \u2022 Priority service scheduling

These are included because we believe in taking care of our customers long after the sale — not just during it.

I'd love to learn more about what you're looking for. Are you available for a quick call today? I can walk you through everything and make sure we find the right fit for your needs and budget.

You can reach me directly at [Phone] or just reply to this email.

Looking forward to connecting,

[Salesperson Name]
Sam Boswell Automotive
[Phone] | [Email]`,
  },
  {
    day: 3,
    type: "text" as const,
    label: "Soft Check-In",
    color: "border-blue-300",
    content: `Hey [First Name], just checking in — the [Year Make Model] you were looking at is still available. Is there anything I can help answer about it? Happy to set up a time to chat whenever works for you. - [Salesperson]`,
  },
  {
    day: 3,
    type: "email" as const,
    label: "Value Proposition + Video",
    subject: "What Makes Sam Boswell Different",
    color: "border-blue-300",
    content: `Hi [First Name],

I wanted to follow up and share a quick look at what sets us apart. Every vehicle at Sam Boswell includes the Boswell Advantage — our commitment to protecting your investment from day one.

[LINK: Paint Protection / Boswell Advantage Video]

Watch this 2-minute video to see what's included and why our customers tell us it was the best decision they made.

If you have any questions about the [Year Make Model] or want to explore other options, I'm here to help. We work with customers across multiple states and can handle most of the process remotely to save you time.

Talk soon,

[Salesperson Name]
Sam Boswell Automotive
[Phone] | [Email]`,
  },
  {
    day: 5,
    type: "text" as const,
    label: "Urgency / Availability",
    color: "border-amber-300",
    content: `[First Name], wanted to give you a heads up — we've had some interest in the [Year Make Model] you were looking at. If you're still considering it, I can check current availability and get you updated numbers. Just let me know! - [Salesperson]`,
  },
  {
    day: 7,
    type: "email" as const,
    label: "Final Touch — Door is Always Open",
    subject: "Still Here If You Need Us, [First Name]",
    color: "border-red-300",
    content: `Hi [First Name],

I know life gets busy, so I'll keep this short.

If the timing isn't right for a new vehicle right now, that's completely okay. When you are ready, my door is always open and I'll make sure you get my best attention.

In the meantime, I'll keep you in the loop on any deals or inventory that might catch your eye through our newsletter.

If anything changes or you want to pick up where we left off, just reply to this email or call me directly at [Phone].

All the best,

[Salesperson Name]
Sam Boswell Automotive
[Phone] | [Email]`,
  },
];

export default function Home() {
  return (
    <>
      <Nav />

      <main className="pt-20">
        {/* Hero */}
        <section className="bg-brand-blue text-white py-16 md:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-gold font-bold text-brand-blue text-2xl shadow-lg">
                SB
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              1-3-5-7 Follow-Up Cadence
            </h1>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
              Structured 7-day aggressive follow-up for new leads, transitioning to newsletter nurture on Day 8+.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
              <div className="rounded-full bg-white/10 px-4 py-2">
                7-day cap on aggressive outreach
              </div>
              <div className="rounded-full bg-white/10 px-4 py-2">
                5-6 total touches maximum
              </div>
              <div className="rounded-full bg-white/10 px-4 py-2">
                Stop on response
              </div>
              <div className="rounded-full bg-white/10 px-4 py-2">
                CAN-SPAM compliant
              </div>
            </div>
          </div>
        </section>

        {/* Why 7 Days */}
        <section id="overview" className="py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Why 7 Days?</h2>
            <div className="rounded-xl bg-red-50 border border-red-200 p-6">
              <p className="text-slate-700 leading-relaxed">
                Data shows a <strong className="text-red-700">38% decrease in service retention</strong> over
                a 3-year lifecycle when aggressive follow-up exceeds 14 days. The 7-day cap cuts that
                risk window in half while maintaining engagement. Beyond 5-6 messages per stage,
                you hit diminishing returns and potential harm to the customer relationship.
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-2">The Rules</h3>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  <li>&#x2022; Max 5-6 messages in 7 days</li>
                  <li>&#x2022; Customer responds = automation stops</li>
                  <li>&#x2022; Salesperson takes over manually</li>
                  <li>&#x2022; No messages outside 8AM-8PM</li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-2">The Goal</h3>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  <li>&#x2022; Engage leads before they go cold</li>
                  <li>&#x2022; Build value, not just quote price</li>
                  <li>&#x2022; Introduce the Boswell Advantage early</li>
                  <li>&#x2022; Transition gracefully to newsletter</li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-2">After Day 7</h3>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  <li>&#x2022; Assign lead stage (Hot/Warm/JB)</li>
                  <li>&#x2022; Enter Sam Boswell Newsletter</li>
                  <li>&#x2022; Sends 1st and 15th monthly</li>
                  <li>&#x2022; Up to 10K emails/mo via Tekion</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Flowchart */}
        <section id="flowchart" className="py-12 md:py-16 bg-slate-50">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Cadence Flowchart</h2>
            <p className="text-slate-500 mb-8">Click any day to expand details on mobile. Every step checks for a customer response before continuing.</p>
            <FlowChart />
          </div>
        </section>

        {/* Templates */}
        <section id="templates" className="py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Message Templates</h2>
            <p className="text-slate-500 mb-8">Click any template to expand. Variables in [brackets] are auto-filled from the CRM.</p>
            <div className="space-y-3">
              {templates.map((t, i) => (
                <TemplateCard key={i} {...t} />
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section id="newsletter" className="py-12 md:py-16 bg-slate-50">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Newsletter Phase (Day 8+)</h2>
            <p className="text-slate-500 mb-8">
              After the 7-day window, leads enter the Sam Boswell Newsletter. Two sends per month, brand-level content.
            </p>
            <Newsletter />
          </div>
        </section>

        {/* Lead Stages */}
        <section id="stages" className="py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Lead Stages & Deal Flags</h2>
            <p className="text-slate-500 mb-8">
              Assign a lead stage on Day 7 or whenever the customer responds. Deal flags are for post-visit scenarios.
            </p>
            <LeadStages />
          </div>
        </section>

        {/* Quick Reference */}
        <section id="reference" className="py-12 md:py-16 bg-slate-50">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">Staff Quick Reference</h2>
            <p className="text-slate-500 mb-8 text-center">Print this card and laminate for each salesperson.</p>
            <QuickReference />
          </div>
        </section>

        {/* Implementation Notes */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Implementation Notes</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { title: "Tekion Build", text: "Use lead creation time as the trigger. Event-driven triggers are not available. If the workflow builder can't support this natively, build as ad hoc campaigns." },
                { title: "Admin", text: "Brad is the Tekion admin who will configure stages, templates, and automation rules. He is the single point of contact for all CRM configuration." },
                { title: "30-Day Pilot", text: "Sean and Josh will be on the floor collecting data on effectiveness. Track response rates per day (1/3/5/7) to optimize which touches perform best." },
                { title: "Monitoring", text: "Pull unsubscribe rate report weekly. Flag immediately if exceeding 10%. Monitor Verizon spam flags on text volume." },
              ].map((n) => (
                <div key={n.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="font-semibold text-slate-900 mb-2">{n.title}</h3>
                  <p className="text-sm text-slate-600">{n.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-brand-blue text-white py-8">
          <div className="mx-auto max-w-4xl px-4 text-center text-sm text-white/60">
            <p>Sam Boswell Automotive Group — Internal Use Only</p>
            <p className="mt-1">1-3-5-7 Follow-Up Cadence System — March 2026</p>
          </div>
        </footer>
      </main>
    </>
  );
}
