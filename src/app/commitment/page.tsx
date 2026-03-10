"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useEditMode } from "@/components/EditModeProvider";
import { useConvexAvailable } from "@/components/ConvexClientProvider";
import ValueAtStakeItem from "@/components/commitment/ValueAtStakeItem";
import SignatureBlock from "@/components/commitment/SignatureBlock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Printer,
  Zap,
  BarChart3,
  GraduationCap,
  Cpu,
  Shield,
  Plus,
  CheckCircle2,
} from "lucide-react";

const VALUE_ITEMS = [
  {
    id: "speedToLead" as const,
    stat: "391%",
    statLabel: "higher conversion in 60 sec",
    title: "Speed-to-Lead Response",
    description:
      "Responding within 60 seconds increases conversion by 391% (Velocify). After 5 minutes, qualification drops 80%. Our 5-minute SLA is the floor — the goal is first contact within 60 seconds.",
    source: "Source: Velocify",
    icon: Zap,
  },
  {
    id: "cadenceConsistency" as const,
    stat: "21x",
    statLabel: "more likely to qualify",
    title: "Structured Follow-Up Cadence",
    description:
      "Responding within 5 minutes makes you 21x more likely to qualify. Our 7-day cadence (3\u00d73, 2\u00d72, 1\u00d71) ensures no lead falls through the cracks.",
    source: "Source: MIT/InsideSales.com Lead Response Study (Dr. James Oldroyd)",
    icon: BarChart3,
  },
  {
    id: "trainingDevelopment" as const,
    stat: "$2,873",
    statLabel: "lost per unsold unit/mo",
    title: "Training & Skill Development",
    description:
      "Every unsold unit costs ~$2,873/month in lost gross + holding costs. Consistent training on word tracks and value delivery directly reduces this.",
    source: "Source: Based on NCM Associates holding cost benchmarks + lost gross estimates",
    icon: GraduationCap,
  },
  {
    id: "toolAdoption" as const,
    stat: "34x",
    statLabel: "more value automated",
    title: "Technology & Tool Adoption",
    description:
      "Automated email campaigns generate 34× more revenue per recipient than manual sends. Full adoption of Concierge, TradePending, and CRM automation multiplies capacity without adding headcount.",
    source: "Source: DMA industry benchmark data",
    icon: Cpu,
  },
  {
    id: "managementAccountability" as const,
    stat: "78%",
    statLabel: "buy from first responder",
    title: "Management Accountability",
    description:
      "78% of customers buy from the first dealer to respond (Lead Connect). Our escalation framework (3-min → 5-min → 15-min manager call) only works if managers actively participate — every unanswered escalation is a lost deal.",
    source: "Source: Lead Connect",
    icon: Shield,
  },
];

type InitialKey = (typeof VALUE_ITEMS)[number]["id"];

export default function CommitmentPage() {
  const convexAvailable = useConvexAvailable();
  if (!convexAvailable) return null;
  return <CommitmentPageInner />;
}

function CommitmentPageInner() {
  const { isEditMode } = useEditMode();
  const commitments = useQuery(api.commitments.list);
  const upsert = useMutation(api.commitments.upsert);
  const remove = useMutation(api.commitments.remove);

  const [showNewForm, setShowNewForm] = useState(false);
  const [localInitials, setLocalInitials] = useState<
    Record<string, Record<InitialKey, string>>
  >({});

  const getInitials = (
    commitmentName: string,
    key: InitialKey,
    savedInitials?: Record<string, string | undefined>
  ) => {
    return localInitials[commitmentName]?.[key] ?? savedInitials?.[key] ?? "";
  };

  const setInitial = (commitmentName: string, key: InitialKey, value: string) => {
    setLocalInitials((prev) => ({
      ...prev,
      [commitmentName]: {
        ...prev[commitmentName],
        [key]: value,
      },
    }));
  };

  return (
    <>
      {/* Hero Header — matches app pattern */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(230,57,70,0.07),_transparent_60%)]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-border bg-muted">
            <span className="text-sm text-muted-foreground">Prepared by</span>
            <span className="text-sm font-bold text-foreground">
              NE<span className="text-brand-red">X</span>T Consulting
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Leadership Commitment
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-2">
            Strategic Alignment &amp; GM Sign-Off
          </p>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            Sam Boswell Automotive Group — March 2026
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Badge variant="secondary" className="text-sm px-4 py-1.5">Value at Stake</Badge>
            <Badge variant="secondary" className="text-sm px-4 py-1.5">5 Strategic Imperatives</Badge>
            <Badge variant="secondary" className="text-sm px-4 py-1.5">GM Acknowledgment</Badge>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="mt-6 no-print bg-transparent border-border text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Printer className="h-4 w-4 mr-2" />
            Print / Save PDF
          </Button>
        </div>
      </section>

      {/* Opening Statement */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <Card className="border-l-4 border-l-brand-red">
            <CardContent className="p-6">
              <p className="text-muted-foreground leading-relaxed">
                The following document outlines the strategic imperatives underpinning our lead
                management framework. Each item represents quantifiable{" "}
                <strong className="text-foreground">value at stake</strong> — the gap between
                current industry averages and what a disciplined, committed team can achieve.
                By initialing each imperative and signing below, leadership affirms their
                commitment to executing this framework without deviation.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Value at Stake Section */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-foreground mb-1">Value at Stake</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Initial each imperative to acknowledge and commit.
          </p>

          {(!commitments || commitments.length === 0) && (
            <div className="space-y-3">
              {VALUE_ITEMS.map((item) => (
                <ValueAtStakeItem
                  key={item.id}
                  {...item}
                  initial={getInitials("__new__", item.id)}
                  onInitialChange={(v) => setInitial("__new__", item.id, v)}
                  locked={false}
                />
              ))}
            </div>
          )}

          {commitments &&
            commitments.length > 0 &&
            commitments.map((c) => (
              <div key={c._id} className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="outline">
                    {c.name} — {c.role}
                  </Badge>
                  {Object.values(c.initials).every((v) => v && v.trim()) && (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  )}
                </div>
                <div className="space-y-3">
                  {VALUE_ITEMS.map((item) => (
                    <ValueAtStakeItem
                      key={item.id}
                      {...item}
                      initial={getInitials(
                        c.name,
                        item.id,
                        c.initials as Record<string, string | undefined>
                      )}
                      onInitialChange={(v) => setInitial(c.name, item.id, v)}
                      locked={!isEditMode}
                    />
                  ))}
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Commitment Statements */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-4">
                Commitment Statements
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                By signing below, I commit to the following:
              </p>
              <ul className="space-y-3">
                {[
                  "Commit to 5-minute first contact SLA across all stores",
                  "Commit to the 7-day cadence framework without deviation",
                  "Commit to mandatory daily training participation",
                  "Commit to clock-in availability and manager escalation protocols",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-brand-red mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Signature Blocks */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold text-foreground mb-1">Signatures</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Each leader signs to confirm alignment and accountability.
          </p>

          <div className="space-y-4">
            {commitments?.map((c) => (
              <SignatureBlock
                key={c._id}
                commitment={c}
                isEditMode={isEditMode}
                onSave={async (data) => {
                  const initials = localInitials[c.name] ?? {};
                  await upsert({
                    name: data.name,
                    role: data.role,
                    initials: {
                      speedToLead: initials.speedToLead ?? c.initials.speedToLead,
                      cadenceConsistency:
                        initials.cadenceConsistency ?? c.initials.cadenceConsistency,
                      trainingDevelopment:
                        initials.trainingDevelopment ?? c.initials.trainingDevelopment,
                      toolAdoption: initials.toolAdoption ?? c.initials.toolAdoption,
                      managementAccountability:
                        initials.managementAccountability ??
                        c.initials.managementAccountability,
                    },
                    signedName: data.signedName,
                    signedDate: data.signedDate,
                  });
                }}
                onClear={() => remove({ id: c._id })}
              />
            ))}

            {(showNewForm || !commitments?.length) && (
              <SignatureBlock
                isEditMode={true}
                onSave={async (data) => {
                  const initials = localInitials["__new__"] ?? {};
                  await upsert({
                    name: data.name,
                    role: data.role,
                    initials: {
                      speedToLead: initials.speedToLead,
                      cadenceConsistency: initials.cadenceConsistency,
                      trainingDevelopment: initials.trainingDevelopment,
                      toolAdoption: initials.toolAdoption,
                      managementAccountability: initials.managementAccountability,
                    },
                    signedName: data.signedName,
                    signedDate: data.signedDate,
                  });
                  setShowNewForm(false);
                  setLocalInitials((prev) => {
                    const next = { ...prev };
                    delete next["__new__"];
                    return next;
                  });
                }}
              />
            )}

            {commitments && commitments.length > 0 && !showNewForm && (
              <Button
                variant="outline"
                onClick={() => setShowNewForm(true)}
                className="w-full border-dashed no-print"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Signature
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="py-12 md:py-16 border-t border-border">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            This document represents a binding commitment among the leadership team of Sam
            Boswell Automotive Group to execute the lead management framework as defined by
            NEXT Consulting. Deviation from the agreed-upon processes requires written
            authorization from ownership.
          </p>
          <p className="text-xs text-muted-foreground mt-4">
            NEXT Consulting — GONEXTCONSULTING.COM — March 2026
          </p>
        </div>
      </section>
    </>
  );
}
