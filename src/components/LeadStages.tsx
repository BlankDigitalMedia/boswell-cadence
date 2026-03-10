import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const stages = [
  {
    name: "Hot",
    variant: "destructive" as const,
    timeline: "0-7 days",
    definition: "Intent to buy within a week. Engaged, responsive, asking about pricing and availability.",
    cadence: "Salesperson works manually. Daily contact.",
  },
  {
    name: "Warm",
    variant: "secondary" as const,
    timeline: "14-30 days",
    definition: "Interested but not ready to commit. Engaged in conversation, has a timeline but it's not immediate.",
    cadence: "Lightweight automation: 2-3 touches over 2 weeks.",
  },
  {
    name: "Just Browsing",
    variant: "outline" as const,
    timeline: "No timeline",
    definition: "Minimal engagement, no clear purchase timeline, or unresponsive after full 1-3-5-7 cadence.",
    cadence: "Newsletter only. Re-evaluate monthly.",
  },
];

const dealFlags = [
  { flag: "Credit Challenged", desc: "Customer didn't qualify. Nurture with credit coaching content." },
  { flag: "Missed on Payment", desc: "Deal lost by $75/mo or less. Manager review for re-engagement." },
  { flag: "Lost - Trade Equity", desc: "Couldn't agree on trade value. Monitor via TradePinion." },
  { flag: "Lost - Other", desc: "Catch-all for other lost deal reasons." },
];

export default function LeadStages() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 md:grid-cols-3">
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

      <div>
        <h3 className="text-lg font-semibold text-card-foreground mb-3">Deal Flags (Post-Visit)</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {dealFlags.map((d) => (
            <Card key={d.flag}>
              <CardContent className="pt-4 pb-4 flex items-start gap-3">
                <Badge variant="outline" className="flex-shrink-0 mt-0.5">{d.flag}</Badge>
                <p className="text-xs text-muted-foreground">{d.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
