"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import type { Doc } from "../../../convex/_generated/dataModel";

interface SignatureBlockProps {
  commitment?: Doc<"commitments">;
  onSave: (data: {
    name: string;
    role: string;
    signedName: string;
    signedDate: string;
  }) => void;
  onClear?: () => void;
  isEditMode: boolean;
}

export default function SignatureBlock({
  commitment,
  onSave,
  onClear,
  isEditMode,
}: SignatureBlockProps) {
  const [name, setName] = useState(commitment?.name ?? "");
  const [role, setRole] = useState(commitment?.role ?? "");
  const [signedName, setSignedName] = useState(commitment?.signedName ?? "");
  const [signedDate, setSignedDate] = useState(
    commitment?.signedDate ?? new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  );

  const isSigned = !!commitment?.signedName;

  if (isSigned && !isEditMode) {
    return (
      <Card className="!p-6">
        <div className="flex items-center justify-between mb-4">
          <Badge className="bg-brand-red text-white hover:bg-brand-red/90">
            Signed
          </Badge>
          <span className="text-xs text-muted-foreground">{commitment.signedDate}</span>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Printed Name
            </span>
            <p className="text-sm font-medium text-foreground">{commitment.name}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Role / Store
            </span>
            <p className="text-sm font-medium text-foreground">{commitment.role}</p>
          </div>
        </div>
        <div className="border-t border-border pt-4">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            Signature
          </span>
          <p
            className="text-2xl text-foreground mt-1"
            style={{ fontFamily: "var(--font-signature)" }}
          >
            {commitment.signedName}
          </p>
        </div>
      </Card>
    );
  }

  if (isSigned && isEditMode) {
    return (
      <Card className="!p-6">
        <div className="flex items-center justify-between mb-4">
          <Badge className="bg-brand-red text-white hover:bg-brand-red/90">
            Signed
          </Badge>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-3.5 w-3.5 mr-1" />
            Clear
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Printed Name
            </span>
            <p className="text-sm font-medium text-foreground">{commitment!.name}</p>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              Role / Store
            </span>
            <p className="text-sm font-medium text-foreground">{commitment!.role}</p>
          </div>
        </div>
        <div className="border-t border-border pt-4">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            Signature
          </span>
          <p
            className="text-2xl text-foreground mt-1"
            style={{ fontFamily: "var(--font-signature)" }}
          >
            {commitment!.signedName}
          </p>
        </div>
      </Card>
    );
  }

  // Empty / form state
  const canSubmit = name.trim() && role.trim() && signedName.trim();

  return (
    <Card className="!p-6 border-dashed">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
            Printed Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-9 px-3 text-sm border border-border rounded bg-secondary text-foreground focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
            placeholder="Full name"
          />
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
            Role / Store
          </label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full h-9 px-3 text-sm border border-border rounded bg-secondary text-foreground focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
            placeholder="e.g. GM — GMC Store"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
            Date
          </label>
          <input
            type="text"
            value={signedDate}
            onChange={(e) => setSignedDate(e.target.value)}
            className="w-full h-9 px-3 text-sm border border-border rounded bg-secondary text-foreground focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
          />
        </div>
        <div>
          <label className="text-[10px] uppercase tracking-wider text-muted-foreground block mb-1">
            Signature (type your name)
          </label>
          <input
            type="text"
            value={signedName}
            onChange={(e) => setSignedName(e.target.value)}
            className="w-full h-9 px-3 text-sm border border-border rounded bg-secondary text-foreground focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
            style={{ fontFamily: "var(--font-signature)", fontSize: "1.25rem" }}
            placeholder="Type your full name"
          />
        </div>
      </div>
      {signedName && (
        <div className="mb-4 py-2 border-b border-border">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            Preview
          </span>
          <p
            className="text-2xl text-foreground mt-1"
            style={{ fontFamily: "var(--font-signature)" }}
          >
            {signedName}
          </p>
        </div>
      )}
      <Button
        onClick={() =>
          onSave({ name, role, signedName, signedDate })
        }
        disabled={!canSubmit}
      >
        Sign Commitment
      </Button>
    </Card>
  );
}
