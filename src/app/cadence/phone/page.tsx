"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Phone, MessageSquare, AlertTriangle, Info } from "lucide-react";
import EditablePhoneCadence from "@/components/EditablePhoneCadence";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

export default function PhoneLeadPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Phone Lead Cadence
        </h1>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Phone leads have higher intent — they called because they&apos;re ready. The
          follow-up cadence is faster and more phone-centric.
        </p>

        {/* Implementation warning */}
        <Alert className="mb-8 border-brand-red">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Phone leads currently receive <strong>no automated follow-up</strong> in
            Tekion. This process needs to be configured by Brad.
          </AlertDescription>
        </Alert>

        <div className="space-y-6">
          {/* Scenario 1 */}
          <Card data-section="answered">
            <CardHeader>
              <div className="group flex items-center gap-3">
                <Badge variant="default" className="text-sm px-3 py-1 font-bold">
                  Scenario 1
                </Badge>
                <CardTitle className="text-base">
                  Call Answered — Conversation Happened
                </CardTitle>
                <CommentSectionIndicator sectionId="answered" pageId="/cadence/phone" />
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-brand-red" />
                  <span>
                    <strong>No automated follow-up.</strong> The salesperson owns it.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-brand-red" />
                  <span>
                    If no appointment set during the call: Task auto-created for
                    salesperson to <strong>follow up within 2 hours</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="h-4 w-4 mt-0.5 flex-shrink-0 text-brand-red" />
                  <span>
                    If appointment set: Standard appointment confirmation sequence
                    applies.
                  </span>
                </li>
              </ul>
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Focus on building the relationship — they chose to call you.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Scenario 2 */}
          <Card data-section="missed">
            <CardHeader>
              <div className="group flex items-center gap-3">
                <Badge variant="secondary" className="text-sm px-3 py-1 font-bold">
                  Scenario 2
                </Badge>
                <CardTitle className="text-base">
                  Call Missed or Voicemail Left
                </CardTitle>
                <CommentSectionIndicator sectionId="missed" pageId="/cadence/phone" />
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <EditablePhoneCadence storageKey="phone-missed" />
            </CardContent>
          </Card>

          <Separator />

          {/* Channel Guidance */}
          <div>
            <div className="group flex items-center gap-2 mb-4" data-section="channel-guidance">
              <h2 className="text-2xl font-bold text-foreground">
                Phone vs. Text: When to Use Each
              </h2>
              <CommentSectionIndicator sectionId="channel-guidance" pageId="/cadence/phone" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-brand-red" />
                    <CardTitle className="text-base">Always Call</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>&#x2022; Day 1 first contact</li>
                    <li>&#x2022; Hot leads</li>
                    <li>&#x2022; Customer who previously called</li>
                    <li>&#x2022; Delivering pricing / deal numbers</li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-brand-red" />
                    <CardTitle className="text-base">Text is OK</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>&#x2022; Initial warm lead re-engagement</li>
                    <li>&#x2022; Appointment confirmations</li>
                    <li>&#x2022; Quick availability updates</li>
                    <li>&#x2022; After-hours acknowledgment</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
