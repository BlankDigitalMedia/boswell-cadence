import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

export default function Newsletter() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-sm">1st</Badge>
              <CardTitle className="text-base">1st of Month</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">&#9679;</span>
                New inventory highlights
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">&#9679;</span>
                Seasonal promotions
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">&#9679;</span>
                Credit Union Sale events and specials
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-sm">15th</Badge>
              <CardTitle className="text-base">15th of Month</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">&#9679;</span>
                Community spotlight
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">&#9679;</span>
                Service tips and reminders
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-0.5">&#9679;</span>
                Customer stories and trade value trends
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Alert variant="destructive" className="border-amber-200 bg-amber-50 text-amber-900 [&>svg]:text-amber-900">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>CAN-SPAM Compliance Checklist</AlertTitle>
        <AlertDescription>
          <div className="grid gap-3 sm:grid-cols-2 mt-3">
            {[
              "Unsubscribe link in footer of every email",
              "Opt-out requests honored within 10 business days (target: same day)",
              "Physical mailing address included",
              "\"From\" address is monitored / replies accepted",
              "Best practice: Consider double opt-in for all customers to strengthen consent records",
              "No deceptive subject lines",
              "No messages outside 8 AM – 8 PM local time (internal policy; TCPA allows until 9 PM)",
              "Current Tekion allocation: 10,000 mass emails/month",
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <Checkbox id={item} className="mt-0.5 border-amber-400" />
                <label htmlFor={item} className="text-sm text-amber-800 cursor-pointer leading-tight">
                  {item}
                </label>
              </div>
            ))}
          </div>
        </AlertDescription>
      </Alert>
    </div>
  );
}
