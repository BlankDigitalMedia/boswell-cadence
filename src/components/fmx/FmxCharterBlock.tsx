"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trash2 } from "lucide-react";

export interface FmxInitiativeInput {
  id: string;
  title: string;
  targetDate: string;
  accepted: boolean;
  notes?: string;
}

export interface FmxCharterInput {
  dealershipName: string;
  agreementDate: string;
  dealerPrincipalName: string;
  generalManagerName: string;
  consultantName: string;
  engagementStartDate: string;
  initiatives: FmxInitiativeInput[];
  dpSignedName: string;
  dpSignedDate: string;
  gmSignedName: string;
  gmSignedDate: string;
}

interface StoredCharter extends FmxCharterInput {
  _id: string;
}

interface FmxCharterBlockProps {
  charter?: StoredCharter;
  onSave: (data: FmxCharterInput) => void;
  onClear?: () => void;
  isEditMode: boolean;
}

const today = () =>
  new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

function buildDefaultInitiatives(
  initiatives?: FmxInitiativeInput[],
): FmxInitiativeInput[] {
  const defaults: Array<Omit<FmxInitiativeInput, "targetDate" | "accepted" | "notes">> = [
    { id: "deal-duration", title: "Deal duration CRM tracking" },
    { id: "daily-training", title: "Daily training cadence (15–20 min)" },
    { id: "phone-recording", title: "Phone call recording + scoring" },
    { id: "long-term-follow-up", title: "Long-term follow-up sequences" },
    { id: "hiring-pipeline", title: "Continuous hiring pipeline" },
    { id: "fmx-reset", title: "FMX culture reset protocol" },
    { id: "custom-1", title: "" },
    { id: "custom-2", title: "" },
  ];

  return defaults.map((item) => {
    const existing = initiatives?.find((initiative) => initiative.id === item.id);
    return {
      id: item.id,
      title: existing?.title ?? item.title,
      targetDate: existing?.targetDate ?? "",
      accepted: existing?.accepted ?? false,
      notes: existing?.notes ?? "",
    };
  });
}

export default function FmxCharterBlock({
  charter,
  onSave,
  onClear,
  isEditMode,
}: FmxCharterBlockProps) {
  const [dealershipName, setDealershipName] = useState(charter?.dealershipName ?? "");
  const [agreementDate, setAgreementDate] = useState(charter?.agreementDate ?? today());
  const [dealerPrincipalName, setDealerPrincipalName] = useState(charter?.dealerPrincipalName ?? "");
  const [generalManagerName, setGeneralManagerName] = useState(charter?.generalManagerName ?? "");
  const [consultantName, setConsultantName] = useState(charter?.consultantName ?? "NEXT Consulting");
  const [engagementStartDate, setEngagementStartDate] = useState(charter?.engagementStartDate ?? today());
  const [initiatives, setInitiatives] = useState<FmxInitiativeInput[]>(
    buildDefaultInitiatives(charter?.initiatives),
  );
  const [dpSignedName, setDpSignedName] = useState(charter?.dpSignedName ?? "");
  const [dpSignedDate, setDpSignedDate] = useState(charter?.dpSignedDate ?? today());
  const [gmSignedName, setGmSignedName] = useState(charter?.gmSignedName ?? "");
  const [gmSignedDate, setGmSignedDate] = useState(charter?.gmSignedDate ?? today());

  const isSigned = !!charter?.dpSignedName && !!charter?.gmSignedName;

  const filteredInitiatives = useMemo(
    () =>
      initiatives.filter((initiative) => {
        if (!initiative.id.startsWith("custom")) return true;
        return Boolean(
          initiative.title.trim() ||
            initiative.targetDate.trim() ||
            initiative.notes?.trim() ||
            initiative.accepted,
        );
      }),
    [initiatives],
  );

  const canSubmit =
    dealershipName.trim() &&
    dealerPrincipalName.trim() &&
    generalManagerName.trim() &&
    consultantName.trim() &&
    dpSignedName.trim() &&
    gmSignedName.trim();

  function updateInitiative(
    id: string,
    updater: (initiative: FmxInitiativeInput) => FmxInitiativeInput,
  ) {
    setInitiatives((current) =>
      current.map((initiative) =>
        initiative.id === id ? updater(initiative) : initiative,
      ),
    );
  }

  function handleSave() {
    if (!canSubmit) return;
    onSave({
      dealershipName,
      agreementDate,
      dealerPrincipalName,
      generalManagerName,
      consultantName,
      engagementStartDate,
      initiatives: filteredInitiatives,
      dpSignedName,
      dpSignedDate,
      gmSignedName,
      gmSignedDate,
    });
  }

  function renderInitiativeTable(locked: boolean) {
    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border text-left text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              <th className="py-2 pr-4">Initiative</th>
              <th className="py-2 px-2 min-w-[150px]">Target Go-Live</th>
              <th className="py-2 px-2 min-w-[110px]">Accepted</th>
              <th className="py-2 pl-4 min-w-[180px]">Notes</th>
            </tr>
          </thead>
          <tbody>
            {initiatives.map((initiative) => {
              const isCustom = initiative.id.startsWith("custom");
              return (
                <tr key={initiative.id} className="border-b border-border/70 align-top">
                  <td className="py-3 pr-4">
                    {locked || !isCustom ? (
                      <span className="font-medium text-foreground">
                        {initiative.title || "Custom initiative"}
                      </span>
                    ) : (
                      <input
                        type="text"
                        value={initiative.title}
                        onChange={(e) =>
                          updateInitiative(initiative.id, (current) => ({
                            ...current,
                            title: e.target.value,
                          }))
                        }
                        className="h-9 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
                        placeholder="Custom initiative"
                      />
                    )}
                  </td>
                  <td className="py-3 px-2">
                    {locked ? (
                      <span className="text-muted-foreground">
                        {initiative.targetDate || "Not set"}
                      </span>
                    ) : (
                      <input
                        type="text"
                        value={initiative.targetDate}
                        onChange={(e) =>
                          updateInitiative(initiative.id, (current) => ({
                            ...current,
                            targetDate: e.target.value,
                          }))
                        }
                        className="h-9 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
                        placeholder="Month Day, Year"
                      />
                    )}
                  </td>
                  <td className="py-3 px-2">
                    {locked ? (
                      <Badge
                        variant={initiative.accepted ? "default" : "secondary"}
                        className={initiative.accepted ? "bg-green-600 text-white" : ""}
                      >
                        {initiative.accepted ? "Accepted" : "Pending"}
                      </Badge>
                    ) : (
                      <label className="inline-flex items-center gap-2 text-sm text-foreground">
                        <input
                          type="checkbox"
                          checked={initiative.accepted}
                          onChange={(e) =>
                            updateInitiative(initiative.id, (current) => ({
                              ...current,
                              accepted: e.target.checked,
                            }))
                          }
                          className="h-4 w-4 rounded border-border text-brand-red focus:ring-brand-red"
                        />
                        Accepted
                      </label>
                    )}
                  </td>
                  <td className="py-3 pl-4">
                    {locked ? (
                      <span className="text-muted-foreground">
                        {initiative.notes?.trim() || "—"}
                      </span>
                    ) : (
                      <input
                        type="text"
                        value={initiative.notes ?? ""}
                        onChange={(e) =>
                          updateInitiative(initiative.id, (current) => ({
                            ...current,
                            notes: e.target.value,
                          }))
                        }
                        className="h-9 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
                        placeholder="Notes"
                      />
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  function renderSignedState(showClear: boolean) {
    return (
      <Card className="space-y-8 !p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <Badge className="bg-brand-red text-white hover:bg-brand-red/90">
              Signed Charter
            </Badge>
            <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
              FMX Accountability System
            </span>
          </div>
          {showClear && onClear && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClear}
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="mr-1 h-3.5 w-3.5" />
              Clear
            </Button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              Dealership
            </span>
            <p className="mt-1 text-sm font-medium text-foreground">
              {charter?.dealershipName}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              Agreement Date
            </span>
            <p className="mt-1 text-sm font-medium text-foreground">
              {charter?.agreementDate}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              Engagement Start
            </span>
            <p className="mt-1 text-sm font-medium text-foreground">
              {charter?.engagementStartDate}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              Dealer Principal
            </span>
            <p className="mt-1 text-sm font-medium text-foreground">
              {charter?.dealerPrincipalName}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              General Manager
            </span>
            <p className="mt-1 text-sm font-medium text-foreground">
              {charter?.generalManagerName}
            </p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              NEXT Consulting
            </span>
            <p className="mt-1 text-sm font-medium text-foreground">
              {charter?.consultantName}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-foreground">
            Initiative Ownership
          </h3>
          {renderInitiativeTable(true)}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-border p-4">
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              Dealer Principal Signature
            </span>
            <p
              className="mt-3 text-2xl text-foreground"
              style={{ fontFamily: "var(--font-signature)" }}
            >
              {charter?.dpSignedName}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">{charter?.dpSignedDate}</p>
          </div>
          <div className="rounded-xl border border-border p-4">
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              General Manager Signature
            </span>
            <p
              className="mt-3 text-2xl text-foreground"
              style={{ fontFamily: "var(--font-signature)" }}
            >
              {charter?.gmSignedName}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">{charter?.gmSignedDate}</p>
          </div>
        </div>
      </Card>
    );
  }

  if (isSigned && !isEditMode) {
    return renderSignedState(false);
  }

  if (isSigned && isEditMode) {
    return renderSignedState(true);
  }

  return (
    <Card className="space-y-8 !p-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            Dealership
          </label>
          <input
            type="text"
            value={dealershipName}
            onChange={(e) => setDealershipName(e.target.value)}
            className="h-10 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
            placeholder="Sam Boswell Automotive Group"
          />
        </div>
        <div>
          <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            Agreement Date
          </label>
          <input
            type="text"
            value={agreementDate}
            onChange={(e) => setAgreementDate(e.target.value)}
            className="h-10 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
          />
        </div>
        <div>
          <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            Engagement Start
          </label>
          <input
            type="text"
            value={engagementStartDate}
            onChange={(e) => setEngagementStartDate(e.target.value)}
            className="h-10 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
          />
        </div>
        <div>
          <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            Dealer Principal
          </label>
          <input
            type="text"
            value={dealerPrincipalName}
            onChange={(e) => setDealerPrincipalName(e.target.value)}
            className="h-10 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
          />
        </div>
        <div>
          <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            General Manager
          </label>
          <input
            type="text"
            value={generalManagerName}
            onChange={(e) => setGeneralManagerName(e.target.value)}
            className="h-10 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
          />
        </div>
        <div>
          <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            NEXT Consulting
          </label>
          <input
            type="text"
            value={consultantName}
            onChange={(e) => setConsultantName(e.target.value)}
            className="h-10 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
          />
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-foreground">
          Initiative Ownership
        </h3>
        {renderInitiativeTable(false)}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border p-4">
          <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            Dealer Principal Signature
          </label>
          <input
            type="text"
            value={dpSignedName}
            onChange={(e) => setDpSignedName(e.target.value)}
            className="h-10 w-full rounded border border-border bg-secondary px-3 text-lg text-foreground outline-none focus:ring-2 focus:ring-brand-red"
            style={{ fontFamily: "var(--font-signature)" }}
            placeholder="Type full name"
          />
          <input
            type="text"
            value={dpSignedDate}
            onChange={(e) => setDpSignedDate(e.target.value)}
            className="mt-3 h-10 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
          />
        </div>
        <div className="rounded-xl border border-border p-4">
          <label className="mb-1 block text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
            General Manager Signature
          </label>
          <input
            type="text"
            value={gmSignedName}
            onChange={(e) => setGmSignedName(e.target.value)}
            className="h-10 w-full rounded border border-border bg-secondary px-3 text-lg text-foreground outline-none focus:ring-2 focus:ring-brand-red"
            style={{ fontFamily: "var(--font-signature)" }}
            placeholder="Type full name"
          />
          <input
            type="text"
            value={gmSignedDate}
            onChange={(e) => setGmSignedDate(e.target.value)}
            className="mt-3 h-10 w-full rounded border border-border bg-secondary px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-brand-red"
          />
        </div>
      </div>

      <Button onClick={handleSave} disabled={!canSubmit}>
        Sign FMX Charter
      </Button>
    </Card>
  );
}
