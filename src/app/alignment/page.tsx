"use client";

import { Component, type ReactNode, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import type { Id } from "../../../convex/_generated/dataModel";
import { useConvexAvailable } from "@/components/ConvexClientProvider";
import { useEditMode } from "@/components/EditModeProvider";
import FmxCharterBlock, {
  type FmxCharterInput,
} from "@/components/fmx/FmxCharterBlock";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";
import PageHeader from "@/components/PageHeader";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  AlertTriangle,
  ClipboardCheck,
  FileSignature,
  Plus,
  ShieldCheck,
} from "lucide-react";

const alignmentPoints = [
  "The General Manager acknowledges the current performance gaps and the need for structured intervention.",
  "Priority initiatives are accepted as named ownership items, not general intentions.",
  "Behavioral execution matters as much as verbal agreement, and progress is reviewed against observed evidence.",
  "NEXT Consulting has a direct reporting line to the Dealer Principal through the weekly pulse structure.",
];

const commitments = [
  "Attend and actively participate in daily training as a reinforcing leader.",
  "Deliver mandated processes consistently and without on-floor modification.",
  "Avoid private counter-instructions that dilute or reverse the agreed method.",
  "Provide timely, accurate data for the daily floor visibility report.",
  "Attend and engage honestly in the weekly alignment pulse meeting.",
];

export default function AlignmentPage() {
  const convexAvailable = useConvexAvailable();

  if (!convexAvailable) {
    return <AlignmentPageStatic showConvexMessage />;
  }

  return (
    <FmxCharterErrorBoundary fallback={<AlignmentPageStatic showDeployMessage />}>
      <AlignmentPageInteractive />
    </FmxCharterErrorBoundary>
  );
}

function AlignmentPageStatic({
  showConvexMessage = false,
  showDeployMessage = false,
}: {
  showConvexMessage?: boolean;
  showDeployMessage?: boolean;
}) {
  return (
    <>
      <PageHeader
        title="General Manager Alignment Charter"
        description="Formalize named ownership, observable leadership behaviors, and documented sign-off for the FMX accountability system."
        accent="red"
      />

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-5xl space-y-8 px-6">
          {showConvexMessage && (
            <Alert className="border-brand-red">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Saved sign-offs unavailable</AlertTitle>
              <AlertDescription>
                Connect Convex to enable stored FMX charter signatures. The reference
                content below still renders without the backend.
              </AlertDescription>
            </Alert>
          )}
          {showDeployMessage && (
            <Alert className="border-brand-red">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>FMX charter backend not deployed yet</AlertTitle>
              <AlertDescription>
                This environment does not have the public `fmxCharters` Convex functions
                yet. Run `npx convex dev` or `npx convex deploy`, then reload to enable
                saved FMX charters. The reference content below remains available.
              </AlertDescription>
            </Alert>
          )}
          <AlignmentReferenceContent />
        </div>
      </section>
    </>
  );
}

function AlignmentPageInteractive() {
  const { isEditMode } = useEditMode();
  const charters = useQuery(api.fmxCharters.list);
  const upsert = useMutation(api.fmxCharters.upsert);
  const remove = useMutation(api.fmxCharters.remove);
  const [showNewForm, setShowNewForm] = useState(false);

  return (
    <>
      <PageHeader
        title="General Manager Alignment Charter"
        description="Formalize named ownership, observable leadership behaviors, and documented sign-off for the FMX accountability system."
        accent="red"
      />

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-5xl space-y-8 px-6">
          <AlignmentReferenceContent />

          <div data-section="ownership-table" className="space-y-4">
            <div className="group flex items-center gap-3">
              <ClipboardCheck className="h-5 w-5 text-brand-red" />
              <h2 className="text-2xl font-bold text-foreground">
                Initiative Ownership Table
              </h2>
              <CommentSectionIndicator
                sectionId="ownership-table"
                pageId="/alignment"
              />
            </div>
            <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
              Each charter captures the dealership context, named owners, target go-live
              dates, and acceptance status for the FMX rollout. Treat this as the formal
              paper record of agreement.
            </p>

            <div className="space-y-5">
              {charters?.map((charter) => (
                <FmxCharterBlock
                  key={charter._id}
                  charter={{ ...charter, _id: charter._id }}
                  isEditMode={isEditMode}
                  onSave={async (data) => {
                    await upsert({
                      id: charter._id,
                      ...data,
                    });
                  }}
                  onClear={() => remove({ id: charter._id as Id<"fmxCharters"> })}
                />
              ))}

              {(showNewForm || !charters?.length) && (
                <FmxCharterBlock
                  isEditMode
                  onSave={async (data: FmxCharterInput) => {
                    await upsert(data);
                    setShowNewForm(false);
                  }}
                />
              )}

              {isEditMode && charters && charters.length > 0 && !showNewForm && (
                <Button
                  variant="outline"
                  className="w-full border-dashed"
                  onClick={() => setShowNewForm(true)}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add Charter
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function AlignmentReferenceContent() {
  return (
    <>
      <div data-section="charter-overview" className="space-y-4">
        <div className="group flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-brand-red" />
          <h2 className="text-2xl font-bold text-foreground">Charter Overview</h2>
          <CommentSectionIndicator sectionId="charter-overview" pageId="/alignment" />
        </div>

        <Card className="border-l-4 border-l-brand-red !p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            This charter creates a dated, shared record of what was approved, who owns
            execution, and how alignment will be reviewed. It replaces vague verbal
            buy-in with a visible operating commitment tied to weekly review.
          </p>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="!p-5">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              How To Use
            </span>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Complete one charter at the start of each new initiative cycle. The
              NEXT Consulting retains a copy, the Dealer Principal retains the signed record,
              and the Say/Do Tracker is used to review follow-through weekly.
            </p>
          </Card>
          <Card className="!p-5">
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Review Standard
            </span>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Progress is judged on observable floor behavior, reporting accuracy, and
              whether agreed processes remain live without drift or quiet reversal.
            </p>
          </Card>
        </div>

        <Card className="!p-6">
          <div className="mb-4 flex items-center gap-2">
            <Badge variant="secondary">General Manager acknowledgment</Badge>
            <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
              what is being signed
            </span>
          </div>
          <ul className="space-y-3">
            {alignmentPoints.map((item, index) => (
              <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                <span className="font-bold text-brand-red">{index + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div data-section="behavioral-commitments" className="space-y-4">
        <div className="group flex items-center gap-3">
          <FileSignature className="h-5 w-5 text-brand-red" />
          <h2 className="text-2xl font-bold text-foreground">
            Behavioral Commitments
          </h2>
          <CommentSectionIndicator
            sectionId="behavioral-commitments"
            pageId="/alignment"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {commitments.map((item) => (
            <Card key={item} className="!p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">{item}</p>
            </Card>
          ))}
        </div>
      </div>

      <div data-section="sign-offs" className="space-y-4">
        <div className="group flex items-center gap-3">
          <FileSignature className="h-5 w-5 text-brand-red" />
          <h2 className="text-2xl font-bold text-foreground">Sign-Offs</h2>
          <CommentSectionIndicator sectionId="sign-offs" pageId="/alignment" />
        </div>
        <Alert className="border-brand-red">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            A documented pattern of missed commitments or withheld execution triggers
            formal review with the Dealer Principal. The charter is the baseline record
            used for that conversation.
          </AlertDescription>
        </Alert>
      </div>
    </>
  );
}

class FmxCharterErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}
