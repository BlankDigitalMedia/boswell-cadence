"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  MessageSquare,
  Mail,
  Phone,
  ClipboardList,
  Undo2,
  Plus,
  Trash2,
  RotateCcw,
  ArrowDown,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import EditableTemplate from "@/components/EditableTemplate";
import { useEditMode } from "@/components/EditModeProvider";

/* ------------------------------------------------------------------ */
/*  Serializable data type                                             */
/* ------------------------------------------------------------------ */

export interface LinearStepData {
  day: string;
  timing: string;
  type: "Text" | "Email" | "Call" | "Task";
  template: string;
  subject?: string;
}

/* ------------------------------------------------------------------ */
/*  Icon helper                                                        */
/* ------------------------------------------------------------------ */

const iconMap: Record<string, typeof MessageSquare> = {
  Text: MessageSquare,
  Email: Mail,
  Call: Phone,
  Task: ClipboardList,
};

const stepTypes: LinearStepData["type"][] = ["Text", "Email", "Call", "Task"];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function EditableLinearCadence({
  storageKey,
  defaultSteps,
  showStopAlert = true,
}: {
  storageKey: string;
  defaultSteps: LinearStepData[];
  showStopAlert?: boolean;
}) {
  const { isEditMode } = useEditMode();
  const [steps, setSteps] = useState<LinearStepData[]>(defaultSteps);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`cadence:${storageKey}`);
    if (saved) {
      try {
        setSteps(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
    setMounted(true);
  }, [storageKey]);

  const persist = useCallback(
    (next: LinearStepData[]) => {
      setSteps(next);
      localStorage.setItem(`cadence:${storageKey}`, JSON.stringify(next));
    },
    [storageKey]
  );

  const resetToDefaults = () => {
    setSteps(defaultSteps);
    localStorage.removeItem(`cadence:${storageKey}`);
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(`template:${storageKey}-`)) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  };

  const isModified =
    mounted && JSON.stringify(steps) !== JSON.stringify(defaultSteps);

  const addStep = () => {
    const newStep: LinearStepData = {
      day: "New Step",
      timing: "Set timing",
      type: "Text",
      template: "Enter template text here...",
    };
    persist([...steps, newStep]);
  };

  const removeStep = (idx: number) => {
    persist(steps.filter((_, i) => i !== idx));
  };

  const moveStep = (idx: number, dir: -1 | 1) => {
    const next = [...steps];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    persist(next);
  };

  const updateStep = (idx: number, patch: Partial<LinearStepData>) => {
    const next = steps.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    persist(next);
  };

  if (!mounted) {
    return (
      <StaticLinearCadence
        steps={defaultSteps}
        storageKey={storageKey}
        showStopAlert={showStopAlert}
      />
    );
  }

  return (
    <div className="space-y-3">
      {isModified && (
        <div className="flex items-center justify-end gap-2">
          <span className="text-xs text-brand-red/70">
            Cadence has been customized
          </span>
          {isEditMode && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetToDefaults}
              className="text-xs"
            >
              <RotateCcw className="h-3 w-3 mr-1" />
              Reset to Defaults
            </Button>
          )}
        </div>
      )}

      {steps.map((t, i) => {
        const Icon = iconMap[t.type] ?? MessageSquare;
        return (
          <div key={`${t.day}-${i}`}>
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="text-sm px-3 py-1 font-bold"
                  >
                    {t.day}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    ({t.timing})
                  </span>
                  <Badge variant="outline" className="ml-auto text-xs">
                    <Icon className="h-3 w-3 mr-1" />
                    {t.type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {/* Edit controls */}
                {isEditMode && (
                <div className="flex flex-wrap items-center gap-2 border-b border-border/50 pb-2">
                  <div className="flex items-center gap-1">
                    <label className="text-xs text-muted-foreground">
                      Day/Period:
                    </label>
                    <input
                      type="text"
                      value={t.day}
                      onChange={(e) =>
                        updateStep(i, { day: e.target.value })
                      }
                      className="w-24 rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <label className="text-xs text-muted-foreground">
                      Timing:
                    </label>
                    <input
                      type="text"
                      value={t.timing}
                      onChange={(e) =>
                        updateStep(i, { timing: e.target.value })
                      }
                      className="w-40 rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <label className="text-xs text-muted-foreground">
                      Type:
                    </label>
                    <select
                      value={t.type}
                      onChange={(e) =>
                        updateStep(i, {
                          type: e.target.value as LinearStepData["type"],
                        })
                      }
                      className="rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                    >
                      {stepTypes.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center gap-1 ml-auto">
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => moveStep(i, -1)}
                      disabled={i === 0}
                      title="Move up"
                    >
                      <ChevronUp className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => moveStep(i, 1)}
                      disabled={i === steps.length - 1}
                      title="Move down"
                    >
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon-xs"
                      onClick={() => removeStep(i)}
                      title="Remove step"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                )}

                {/* Subject for email */}
                {isEditMode && t.type === "Email" && (
                  <div className="flex items-center gap-1">
                    <label className="text-xs text-muted-foreground">
                      Subject:
                    </label>
                    <input
                      type="text"
                      value={t.subject ?? ""}
                      onChange={(e) =>
                        updateStep(i, { subject: e.target.value })
                      }
                      placeholder="Email subject line..."
                      className="flex-1 rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                    />
                  </div>
                )}

                <EditableTemplate
                  templateKey={`${storageKey}-${t.day.toLowerCase().replace(/\s/g, "")}-${i}`}
                  defaultValue={t.template}
                  subject={t.type === "Email" ? t.subject : undefined}
                  isEditMode={isEditMode}
                />
              </CardContent>
            </Card>
            {i < steps.length - 1 && (
              <div className="flex justify-center py-1">
                <ArrowDown className="h-4 w-4 text-muted-foreground" />
              </div>
            )}
          </div>
        );
      })}

      {/* Add step button */}
      {isEditMode && (
      <Button
        variant="outline"
        onClick={addStep}
        className="w-full border-dashed"
      >
        <Plus className="h-4 w-4 mr-1" />
        Add Step
      </Button>
      )}

      {showStopAlert && (
        <Alert>
          <Undo2 className="h-4 w-4" />
          <AlertDescription>
            If customer responds at any point →{" "}
            <strong>STOP cadence</strong>, salesperson takes over manually.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Static version for SSR                                             */
/* ------------------------------------------------------------------ */

function StaticLinearCadence({
  steps,
  storageKey,
  showStopAlert,
}: {
  steps: LinearStepData[];
  storageKey: string;
  showStopAlert?: boolean;
}) {
  return (
    <div className="space-y-3">
      {steps.map((t, i) => {
        const Icon = iconMap[t.type] ?? MessageSquare;
        return (
          <div key={`${t.day}-${i}`}>
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <Badge
                    variant="secondary"
                    className="text-sm px-3 py-1 font-bold"
                  >
                    {t.day}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    ({t.timing})
                  </span>
                  <Badge variant="outline" className="ml-auto text-xs">
                    <Icon className="h-3 w-3 mr-1" />
                    {t.type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <EditableTemplate
                  templateKey={`${storageKey}-${t.day.toLowerCase().replace(/\s/g, "")}-${i}`}
                  defaultValue={t.template}
                  subject={t.subject}
                />
              </CardContent>
            </Card>
            {i < steps.length - 1 && (
              <div className="flex justify-center py-1">
                <ArrowDown className="h-4 w-4 text-muted-foreground" />
              </div>
            )}
          </div>
        );
      })}
      {showStopAlert && (
        <Alert>
          <Undo2 className="h-4 w-4" />
          <AlertDescription>
            If customer responds at any point →{" "}
            <strong>STOP cadence</strong>, salesperson takes over manually.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
