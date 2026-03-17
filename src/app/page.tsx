import Link from "next/link";
import {
  ArrowRight,
  Phone,
  Globe,
  MapPin,
  Tag,
  Mail,
  Wrench,
  Star,
  GraduationCap,
  BookOpen,
  Handshake,
  ShieldCheck,
  Eye,
  BriefcaseBusiness,
} from "lucide-react";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

const playbookSections = [
  {
    href: "/cadence",
    title: "Internet Lead Cadence",
    desc: "Days 1–7 follow-up system (3×3 → 2×2 → 1×1) with templates for every touch.",
    icon: Globe,
    num: "01",
  },
  {
    href: "/cadence/phone",
    title: "Phone Lead Handling",
    desc: "Separate cadence for inbound phone leads — higher intent, faster response.",
    icon: Phone,
    num: "02",
  },
  {
    href: "/routing",
    title: "SLA & Lead Routing",
    desc: "Response time expectations, round-robin reassignment, and after-hours protocol.",
    icon: MapPin,
    num: "03",
  },
  {
    href: "/stages",
    title: "Lead Stages & Deal Flags",
    desc: "Hot, Warm, and Nurture classifications with deal flag workflows.",
    icon: Tag,
    num: "04",
  },
  {
    href: "/newsletter",
    title: "Newsletter & Compliance",
    desc: "Day 8+ newsletter content rotation and CAN-SPAM/TCPA compliance.",
    icon: Mail,
    num: "05",
  },
  {
    href: "/tools",
    title: "Tools & Integrations",
    desc: "Concierge Tool, TradePending, and appointment confirmation logic.",
    icon: Wrench,
    num: "06",
  },
  {
    href: "/programs",
    title: "Sales Programs",
    desc: "Boswell Advantage and Advanced Equity Program — what they are and how to present them.",
    icon: Star,
    num: "07",
  },
  {
    href: "/training",
    title: "Training & Channel Strategy",
    desc: "Training schedule, phone vs. text guidance, and daily scripting practice.",
    icon: GraduationCap,
    num: "08",
  },
  {
    href: "/reference",
    title: "Staff Quick Reference",
    desc: "Printable laminate card with the full system at a glance.",
    icon: BookOpen,
    num: "09",
  },
  {
    href: "/commitment",
    title: "Leadership Commitment",
    desc: "Strategic alignment sign-off — Value at Stake and General Manager acknowledgment.",
    icon: Handshake,
    num: "10",
  },
  {
    href: "/alignment",
    title: "General Manager Alignment Charter",
    desc: "Formal FMX ownership charter with initiative acceptance and dual signatures.",
    icon: ShieldCheck,
    num: "11",
  },
  {
    href: "/visibility",
    title: "Mandates & Visibility",
    desc: "Directive tracking, daily visibility reporting, weekly pulse review, and 90-day scorecard.",
    icon: Eye,
    num: "12",
  },
  {
    href: "/compliance",
    title: "Compliance & Escalation",
    desc: "Say/Do tracking, FMX scoring, resistance logging, and DP escalation brief.",
    icon: BriefcaseBusiness,
    num: "13",
  },
];

const stats = [
  { value: "5 Min", label: "Speed-to-Lead SLA" },
  { value: "7 Day", label: "Follow-Up Cadence" },
  { value: "Weekly", label: "Alignment Pulse" },
  { value: "90 Day", label: "Compliance Scorecard" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-dark">
        {/* Diagonal accent stripe */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-5"
            style={{ background: "radial-gradient(circle, #c9a84c 0%, transparent 70%)" }} />
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-brand-red via-client-gold to-transparent" />
          <div className="absolute top-0 left-0 w-1 h-full bg-brand-red opacity-60" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 py-20 md:py-28">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8 bg-brand-red" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-white/50">
              Prepared by NE<span className="text-brand-red">X</span>T Consulting
            </span>
          </div>

          <div className="md:flex md:items-end md:justify-between md:gap-12">
            <div className="flex-1">
              <h1
                className="text-5xl md:text-7xl font-extrabold uppercase leading-[0.9] tracking-tight text-white mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                The<br />
                <span className="text-brand-red">
                  NE<span className="text-white">X</span>T Consulting
                </span>
                <br />
                Playbook
              </h1>
              <p className="text-client-gold font-semibold text-lg md:text-xl tracking-wide uppercase mb-2">
                Sam Boswell Automotive Group
              </p>
              <p className="text-white/50 text-base max-w-md">
                Sales performance, leadership accountability, and floor execution in one operating manual.
              </p>
            </div>

            {/* Stat strip */}
            <div className="mt-10 md:mt-0 grid grid-cols-2 gap-px bg-white/10 border border-white/10 md:min-w-[280px]">
              {stats.map((s) => (
                <div key={s.label} className="bg-brand-dark px-5 py-4">
                  <div
                    className="text-3xl font-black text-client-gold leading-none"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-white/40 mt-1 uppercase tracking-wide">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Playbook Sections */}
      <section className="py-14 md:py-20 bg-[#f7f7f7]">
        <div className="mx-auto max-w-5xl px-6">
          <div className="group flex items-center gap-3 mb-10" data-section="playbook-sections">
            <div className="h-8 w-1 bg-brand-red flex-shrink-0" />
            <h2
              className="text-3xl md:text-4xl font-extrabold uppercase text-foreground tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Playbook Sections
            </h2>
            <CommentSectionIndicator sectionId="playbook-sections" pageId="/" />
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {playbookSections.map((s) => {
              const Icon = s.icon;
              return (
                <Link key={s.href} href={s.href} className="group block">
                  <div className="relative flex items-start gap-4 bg-white border border-border p-5 transition-all duration-150 group-hover:border-brand-red group-hover:shadow-md">
                    {/* Number */}
                    <span
                      className="text-4xl font-black text-border leading-none select-none flex-shrink-0 group-hover:text-brand-red/20 transition-colors"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {s.num}
                    </span>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="h-3.5 w-3.5 text-brand-red flex-shrink-0" />
                        <span className="text-sm font-bold text-foreground tracking-tight">{s.title}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-brand-red flex-shrink-0 mt-1 transition-colors" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lead Follow-Up Snapshot */}
      <section className="py-14 md:py-20 bg-white border-t border-border">
        <div className="mx-auto max-w-5xl px-6">
          <div className="group flex items-center gap-3 mb-10" data-section="core-principles">
            <div className="h-8 w-1 bg-brand-red flex-shrink-0" />
            <h2
              className="text-3xl md:text-4xl font-extrabold uppercase text-foreground tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Internet Lead Follow-Up Snapshot
            </h2>
            <CommentSectionIndicator sectionId="core-principles" pageId="/" />
          </div>

          <div className="mb-10 bg-brand-dark text-white px-6 py-5 border-l-4 border-brand-red">
            <p className="text-sm md:text-base leading-relaxed">
              This section summarizes the <span className="text-client-gold font-bold">internet lead follow-up system</span> inside the broader playbook.
              The operating cadence is a 7-day sequence (3×3 → 2×2 → 1×1) designed to engage the lead while intent is highest, then hand off to newsletter nurture.{" "}
              <span className="text-white/70">Phone remains the primary conversion path — text supports the process, but does not replace the call.</span>
            </p>
          </div>

          <div className="grid gap-0 md:grid-cols-3 border border-border">
            {[
              {
                label: "Cadence Rules",
                accent: "bg-brand-red",
                items: [
                  "17+ touches across 7 days",
                  "Customer responds → automation stops",
                  "Salesperson takes over manually",
                  "No messages outside 8 AM – 8 PM",
                ],
              },
              {
                label: "Cadence Intent",
                accent: "bg-client-gold",
                items: [
                  "Engage leads while intent is highest",
                  "Build value before quoting price",
                  "Use phone as the primary conversion path",
                  "Introduce the Boswell Advantage early",
                ],
              },
              {
                label: "Newsletter Transition",
                accent: "bg-client-blue",
                items: [
                  "Assign lead stage (Hot / Warm / Nurture)",
                  "Move into the Sam Boswell Newsletter",
                  "Sends on the 1st and 15th monthly",
                  "Stay within Tekion allocation limits",
                ],
              },
            ].map((card) => (
              <div key={card.label} className="border-r border-border last:border-r-0 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className={`h-3 w-3 ${card.accent}`} />
                  <span
                    className="text-xs font-bold uppercase tracking-[0.15em] text-foreground"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {card.label}
                  </span>
                </div>
                <ul className="space-y-2.5">
                  {card.items.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex gap-2.5">
                      <span className="text-brand-red font-bold mt-px flex-shrink-0">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Notes */}
      <section className="py-14 md:py-20 bg-white border-t border-border">
        <div className="mx-auto max-w-5xl px-6">
          <div className="group flex items-center gap-3 mb-10" data-section="implementation">
            <div className="h-8 w-1 bg-client-gold flex-shrink-0" />
            <h2
              className="text-3xl md:text-4xl font-extrabold uppercase text-foreground tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Implementation Notes
            </h2>
            <CommentSectionIndicator sectionId="implementation" pageId="/" />
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {[
              {
                title: "Tekion Build",
                tag: "CRM Config",
                text: "Use lead creation time as the trigger. Event-driven triggers are not available. If the workflow builder can't support this natively, build as ad hoc campaigns.",
              },
              {
                title: "Admin",
                tag: "Point of Contact",
                text: "Brad is the Tekion admin who will configure stages, templates, and automation rules. He is the single point of contact for all CRM configuration.",
              },
              {
                title: "30-Day Pilot",
                tag: "Launch",
                text: "Shawn and Josh will be on the floor collecting data on effectiveness. Track response rates per day across the 7-day cadence to optimize which touches perform best.",
              },
              {
                title: "Monitoring",
                tag: "Compliance",
                text: "Pull unsubscribe rate report weekly. Flag immediately if email unsubscribe exceeds 0.5% per send or SMS opt-out exceeds 1% per send. Monitor Verizon spam flags on text volume.",
              },
            ].map((n) => (
              <div key={n.title} className="border border-border p-6 bg-[#f7f7f7]">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-bold text-foreground text-base">{n.title}</h3>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-client-blue bg-client-blue/10 px-2 py-0.5 flex-shrink-0">
                    {n.tag}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{n.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
