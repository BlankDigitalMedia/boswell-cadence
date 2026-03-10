"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import EditableTemplate from "@/components/EditableTemplate";
import { useEditMode } from "@/components/EditModeProvider";

/* ------------------------------------------------------------------ */
/*  Serializable data type                                             */
/* ------------------------------------------------------------------ */

export interface PhoneStepData {
  timing: string;
  timingVariant: "destructive" | "secondary" | "outline" | "default";
  type: "text" | "call" | "task" | "note";
  label: string;
  template?: string;
  note?: string;
}

const iconMap: Record<string, typeof MessageSquare> = {
  text: MessageSquare,
  call: Phone,
  task: ClipboardList,
  note: ClipboardList,
};

const typeLabels: Record<string, string> = {
  text: "Text",
  call: "Phone",
  task: "Task",
  note: "Note",
};

const stepTypes: PhoneStepData["type"][] = ["text", "call", "task", "note"];
const variantOptions: PhoneStepData["timingVariant"][] = [
  "destructive",
  "secondary",
  "outline",
  "default",
];

/* ------------------------------------------------------------------ */
/*  Default data for Scenario 2                                        */
/* ------------------------------------------------------------------ */

export const defaultPhoneSteps: PhoneStepData[] = [
  {
    timing: "Within 5 min",
    timingVariant: "destructive",
    type: "text",
    label: "Auto-text",
    template: `Hi [First Name], sorry I missed your call! This is [Salesperson] at Sam Boswell. I'd love to help \u2014 I'll try you again shortly. If you beat me to it, give me a ring at [Phone].`,
  },
  {
    timing: "Within 15 min",
    timingVariant: "outline",
    type: "call",
    label: "Task created for callback attempt",
  },
  {
    timing: "End of Day 1",
    timingVariant: "outline",
    type: "note",
    label: "No contact? Rejoin standard internet cadence at Day 1",
    note: "SKIP the welcome email \u2014 they called, they already know who you are.",
  },
  {
    timing: "Day 2 (phone only)",
    timingVariant: "secondary",
    type: "text",
    label: "Text check-in",
    template: `Hey [First Name], I tried reaching you yesterday after your call. Give me a ring at [Phone] when you have a sec \u2014 I only need a couple minutes. - [Salesperson]`,
  },
  {
    timing: "Day 3+",
    timingVariant: "outline",
    type: "note",
    label: "Merge into standard 1-3-5-7 cadence at Day 3",
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function EditablePhoneCadence({
  storageKey = "phone-missed",
  defaultSteps = defaultPhoneSteps,
}: {
  storageKey?: string;
  defaultSteps?: PhoneStepData[];
}) {
  const { isEditMode } = useEditMode();
  const [steps, setSteps] = useState<PhoneStepData[]>(defaultSteps);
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
    (next: PhoneStepData[]) => {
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
    persist([
      ...steps,
      {
        timing: "New timing",
        timingVariant: "outline",
        type: "text",
        label: "New step",
        template: "Enter template text here...",
      },
    ]);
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

  const updateStep = (idx: number, patch: Partial<PhoneStepData>) => {
    persist(steps.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  if (!mounted) {
    return <StaticPhoneCadence steps={defaultSteps} storageKey={storageKey} />;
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

      {steps.map((s, i) => {
        const Icon = iconMap[s.type] ?? ClipboardList;
        return (
          <div key={`${s.timing}-${i}`} className="rounded-md border bg-muted/50 p-3">
            {/* Header row */}
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={s.timingVariant} className="text-xs">
                {s.timing}
              </Badge>
              {s.type !== "note" && (
                <Icon className="h-4 w-4 text-muted-foreground" />
              )}
              <span className="text-sm font-medium">{s.label}</span>
            </div>

            {/* Edit controls */}
            {isEditMode && (
            <div className="flex flex-wrap items-center gap-2 border-b border-border/50 pb-2 mb-2">
              <div className="flex items-center gap-1">
                <label className="text-xs text-muted-foreground">
                  Timing:
                </label>
                <input
                  type="text"
                  value={s.timing}
                  onChange={(e) =>
                    updateStep(i, { timing: e.target.value })
                  }
                  className="w-32 rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                />
              </div>
              <div className="flex items-center gap-1">
                <label className="text-xs text-muted-foreground">
                  Style:
                </label>
                <select
                  value={s.timingVariant}
                  onChange={(e) =>
                    updateStep(i, {
                      timingVariant: e.target
                        .value as PhoneStepData["timingVariant"],
                    })
                  }
                  className="rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                >
                  {variantOptions.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-1">
                <label className="text-xs text-muted-foreground">
                  Type:
                </label>
                <select
                  value={s.type}
                  onChange={(e) =>
                    updateStep(i, {
                      type: e.target.value as PhoneStepData["type"],
                    })
                  }
                  className="rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                >
                  {stepTypes.map((st) => (
                    <option key={st} value={st}>
                      {typeLabels[st]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-1 flex-1 min-w-0">
                <label className="text-xs text-muted-foreground">
                  Label:
                </label>
                <input
                  type="text"
                  value={s.label}
                  onChange={(e) =>
                    updateStep(i, { label: e.target.value })
                  }
                  className="flex-1 min-w-0 rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                />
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

            {/* Template or note */}
            {s.template && (
              <EditableTemplate
                templateKey={`${storageKey}-step${i}`}
                defaultValue={s.template}
                isEditMode={isEditMode}
              />
            )}
            {s.note && !s.template && (
              isEditMode ? (
                <div className="flex items-center gap-1">
                  <label className="text-xs text-muted-foreground">
                    Note:
                  </label>
                  <input
                    type="text"
                    value={s.note}
                    onChange={(e) =>
                      updateStep(i, { note: e.target.value })
                    }
                    className="flex-1 rounded-md border bg-background px-2 py-1 text-xs text-muted-foreground outline-none focus:border-brand-red/50"
                  />
                </div>
              ) : (
                <p className="text-xs text-muted-foreground mt-1 ml-1">
                  {s.note}
                </p>
              )
            )}
          </div>
        );
      })}

      {/* Add step */}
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

      {/* Stop on Response */}
      <Alert className="mt-2">
        <Undo2 className="h-4 w-4" />
        <AlertDescription>
          If customer responds → <strong>STOP automation</strong>, rep takes
          over manually
        </AlertDescription>
      </Alert>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Static version for SSR                                             */
/* ------------------------------------------------------------------ */

function StaticPhoneCadence({
  steps,
  storageKey,
}: {
  steps: PhoneStepData[];
  storageKey: string;
}) {
  return (
    <div className="space-y-3">
      {steps.map((s, i) => {
        const Icon = iconMap[s.type] ?? ClipboardList;
        return (
          <div key={`${s.timing}-${i}`} className="rounded-md border bg-muted/50 p-3">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={s.timingVariant} className="text-xs">
                {s.timing}
              </Badge>
              {s.type !== "note" && (
                <Icon className="h-4 w-4 text-muted-foreground" />
              )}
              <span className="text-sm font-medium">{s.label}</span>
            </div>
            {s.template && (
              <EditableTemplate
                templateKey={`${storageKey}-step${i}`}
                defaultValue={s.template}
              />
            )}
            {s.note && !s.template && (
              <p className="text-xs text-muted-foreground mt-1 ml-1">
                {s.note}
              </p>
            )}
          </div>
        );
      })}
      <Alert className="mt-2">
        <Undo2 className="h-4 w-4" />
        <AlertDescription>
          If customer responds → <strong>STOP automation</strong>, rep takes
          over manually
        </AlertDescription>
      </Alert>
    </div>
  );
}
