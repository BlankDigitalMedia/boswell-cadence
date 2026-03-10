"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
/*  Serializable data types (no React components – icons derived from type) */
/* ------------------------------------------------------------------ */

export interface TouchData {
  type: "text" | "email" | "call" | "task";
  label: string;
  template: string;
  subject?: string;
}

export interface DayData {
  day: number;
  label: string;
  variant: "default" | "secondary" | "outline" | "destructive";
  touches: TouchData[];
}

/* ------------------------------------------------------------------ */
/*  Icon helper                                                        */
/* ------------------------------------------------------------------ */

const iconMap: Record<string, typeof MessageSquare> = {
  text: MessageSquare,
  email: Mail,
  call: Phone,
  task: ClipboardList,
};

const typeLabels: Record<string, string> = {
  text: "Text",
  email: "Email",
  call: "Phone",
  task: "Task",
};

const touchTypes: TouchData["type"][] = ["text", "email", "call", "task"];
const variantOptions: DayData["variant"][] = [
  "default",
  "secondary",
  "outline",
  "destructive",
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function EditableCadence({
  storageKey,
  defaultSteps,
}: {
  storageKey: string;
  defaultSteps: DayData[];
}) {
  const { isEditMode } = useEditMode();
  const [steps, setSteps] = useState<DayData[]>(defaultSteps);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`cadence:${storageKey}`);
    if (saved) {
      try {
        setSteps(JSON.parse(saved));
      } catch {
        // ignore bad data
      }
    }
    setMounted(true);
  }, [storageKey]);

  // Save helper
  const persist = useCallback(
    (next: DayData[]) => {
      setSteps(next);
      localStorage.setItem(`cadence:${storageKey}`, JSON.stringify(next));
    },
    [storageKey]
  );

  const resetToDefaults = () => {
    setSteps(defaultSteps);
    localStorage.removeItem(`cadence:${storageKey}`);
    // Also clear all individual template overrides for this cadence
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

  /* -- Day-level mutations -- */

  const addDay = () => {
    const maxDay = steps.reduce((m, s) => Math.max(m, s.day), 0);
    const newDay: DayData = {
      day: maxDay + 1,
      label: "New Step",
      variant: "outline",
      touches: [
        {
          type: "text",
          label: "New touch",
          template: "Enter template text here...",
        },
      ],
    };
    persist([...steps, newDay]);
  };

  const removeDay = (idx: number) => {
    persist(steps.filter((_, i) => i !== idx));
  };

  const moveDay = (idx: number, dir: -1 | 1) => {
    const next = [...steps];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    persist(next);
  };

  const updateDay = (idx: number, patch: Partial<DayData>) => {
    const next = steps.map((s, i) => (i === idx ? { ...s, ...patch } : s));
    persist(next);
  };

  /* -- Touch-level mutations -- */

  const addTouch = (dayIdx: number) => {
    const next = [...steps];
    next[dayIdx] = {
      ...next[dayIdx],
      touches: [
        ...next[dayIdx].touches,
        {
          type: "text",
          label: "New touch",
          template: "Enter template text here...",
        },
      ],
    };
    persist(next);
  };

  const removeTouch = (dayIdx: number, touchIdx: number) => {
    const next = [...steps];
    next[dayIdx] = {
      ...next[dayIdx],
      touches: next[dayIdx].touches.filter((_, i) => i !== touchIdx),
    };
    persist(next);
  };

  const updateTouch = (
    dayIdx: number,
    touchIdx: number,
    patch: Partial<TouchData>
  ) => {
    const next = [...steps];
    next[dayIdx] = {
      ...next[dayIdx],
      touches: next[dayIdx].touches.map((t, i) =>
        i === touchIdx ? { ...t, ...patch } : t
      ),
    };
    persist(next);
  };

  const moveTouch = (dayIdx: number, touchIdx: number, dir: -1 | 1) => {
    const next = [...steps];
    const touches = [...next[dayIdx].touches];
    const target = touchIdx + dir;
    if (target < 0 || target >= touches.length) return;
    [touches[touchIdx], touches[target]] = [touches[target], touches[touchIdx]];
    next[dayIdx] = { ...next[dayIdx], touches };
    persist(next);
  };

  /* -- Render -- */

  if (!mounted) {
    // SSR-safe: render default layout without edit controls
    return <StaticCadence steps={defaultSteps} storageKey={storageKey} />;
  }

  return (
    <div className="space-y-6">
      {/* Reset bar */}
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

      {/* Level 1: Days */}
      <Accordion
        multiple
        defaultValue={steps.map((_, i) => i)}
        className="space-y-3"
      >
        {steps.map((d, i) => (
          <AccordionItem key={`${d.day}-${i}`} value={i} className="border-none">
            <Card>
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <div className="flex items-center gap-3 w-full">
                  <Badge
                    variant={d.variant}
                    className="text-sm px-3 py-1 font-bold"
                  >
                    Day {d.day}
                  </Badge>
                  <span className="font-semibold text-card-foreground">
                    {d.label}
                  </span>
                  <Badge variant="outline" className="ml-auto mr-2 text-xs">
                    {d.touches.length} touch
                    {d.touches.length !== 1 ? "es" : ""}
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <CardContent className="pt-0 pb-3 space-y-2">
                  {/* Day edit controls */}
                  {isEditMode && (
                  <div className="flex flex-wrap items-center gap-2 mb-2 border-b border-border/50 pb-2">
                    <div className="flex items-center gap-1">
                      <label className="text-xs text-muted-foreground">
                        Day:
                      </label>
                      <input
                        type="number"
                        min={1}
                        value={d.day}
                        onChange={(e) =>
                          updateDay(i, {
                            day: parseInt(e.target.value) || 1,
                          })
                        }
                        className="w-14 rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <label className="text-xs text-muted-foreground">
                        Label:
                      </label>
                      <input
                        type="text"
                        value={d.label}
                        onChange={(e) =>
                          updateDay(i, { label: e.target.value })
                        }
                        className="w-36 rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <label className="text-xs text-muted-foreground">
                        Style:
                      </label>
                      <select
                        value={d.variant}
                        onChange={(e) =>
                          updateDay(i, {
                            variant: e.target.value as DayData["variant"],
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
                    <div className="flex items-center gap-1 ml-auto">
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => moveDay(i, -1)}
                        disabled={i === 0}
                        title="Move up"
                      >
                        <ChevronUp className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => moveDay(i, 1)}
                        disabled={i === steps.length - 1}
                        title="Move down"
                      >
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="icon-xs"
                        onClick={() => removeDay(i)}
                        title="Remove day"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  )}

                  {/* Level 2: Touches within each day */}
                  <Accordion multiple className="space-y-1.5">
                    {d.touches.map((t, j) => {
                      const Icon = iconMap[t.type] ?? MessageSquare;
                      return (
                        <AccordionItem
                          key={`${i}-${j}`}
                          value={j}
                          className="border-none"
                        >
                          <div className="rounded-md border bg-muted/50">
                            <AccordionTrigger className="px-3 py-2 hover:no-underline">
                              <div className="flex items-center gap-3 w-full">
                                <Icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <Badge
                                  variant="outline"
                                  className="text-xs w-14 justify-center"
                                >
                                  {typeLabels[t.type]}
                                </Badge>
                                <span className="text-sm text-card-foreground">
                                  {t.label}
                                </span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="px-3 pb-3 space-y-2">
                                {/* Touch edit controls */}
                                {isEditMode && (
                                <div className="flex flex-wrap items-center gap-2 border-b border-border/50 pb-2">
                                  <div className="flex items-center gap-1">
                                    <label className="text-xs text-muted-foreground">
                                      Type:
                                    </label>
                                    <select
                                      value={t.type}
                                      onChange={(e) =>
                                        updateTouch(i, j, {
                                          type: e.target
                                            .value as TouchData["type"],
                                        })
                                      }
                                      className="rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                                    >
                                      {touchTypes.map((tt) => (
                                        <option key={tt} value={tt}>
                                          {typeLabels[tt]}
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
                                      value={t.label}
                                      onChange={(e) =>
                                        updateTouch(i, j, {
                                          label: e.target.value,
                                        })
                                      }
                                      className="flex-1 min-w-0 rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                                    />
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Button
                                      variant="ghost"
                                      size="icon-xs"
                                      onClick={() => moveTouch(i, j, -1)}
                                      disabled={j === 0}
                                      title="Move up"
                                    >
                                      <ChevronUp className="h-3 w-3" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="icon-xs"
                                      onClick={() => moveTouch(i, j, 1)}
                                      disabled={
                                        j === d.touches.length - 1
                                      }
                                      title="Move down"
                                    >
                                      <ChevronDown className="h-3 w-3" />
                                    </Button>
                                    <Button
                                      variant="destructive"
                                      size="icon-xs"
                                      onClick={() => removeTouch(i, j)}
                                      title="Remove touch"
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </Button>
                                  </div>
                                </div>
                                )}

                                {/* Subject field for email type */}
                                {isEditMode && t.type === "email" && (
                                  <div className="flex items-center gap-1">
                                    <label className="text-xs text-muted-foreground">
                                      Subject:
                                    </label>
                                    <input
                                      type="text"
                                      value={t.subject ?? ""}
                                      onChange={(e) =>
                                        updateTouch(i, j, {
                                          subject: e.target.value,
                                        })
                                      }
                                      placeholder="Email subject line..."
                                      className="flex-1 rounded-md border bg-background px-2 py-1 text-xs text-card-foreground outline-none focus:border-brand-red/50"
                                    />
                                  </div>
                                )}

                                <EditableTemplate
                                  templateKey={`${storageKey}-d${d.day}-t${j}`}
                                  defaultValue={t.template}
                                  subject={
                                    t.type === "email"
                                      ? t.subject
                                      : undefined
                                  }
                                  isEditMode={isEditMode}
                                />
                              </div>
                            </AccordionContent>
                          </div>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>

                  {/* Add touch button */}
                  {isEditMode && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => addTouch(i)}
                    className="w-full border border-dashed border-border/50 text-muted-foreground hover:text-card-foreground"
                  >
                    <Plus className="h-3 w-3 mr-1" />
                    Add Touch
                  </Button>
                  )}

                  <Alert className="mt-2">
                    <Undo2 className="h-4 w-4" />
                    <AlertDescription>
                      If customer responds →{" "}
                      <strong>STOP automation</strong>, rep takes over
                      manually
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </AccordionContent>
            </Card>
          </AccordionItem>
        ))}
      </Accordion>

      {/* Add day button */}
      {isEditMode && (
      <Button
        variant="outline"
        onClick={addDay}
        className="w-full border-dashed"
      >
        <Plus className="h-4 w-4 mr-1" />
        Add Day
      </Button>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Static version for SSR / before hydration                         */
/* ------------------------------------------------------------------ */

function StaticCadence({
  steps,
  storageKey,
}: {
  steps: DayData[];
  storageKey: string;
}) {
  return (
    <div className="space-y-6">
      <Accordion
        multiple
        defaultValue={steps.map((_, i) => i)}
        className="space-y-3"
      >
        {steps.map((d, i) => (
          <AccordionItem key={d.day} value={i} className="border-none">
            <Card>
              <AccordionTrigger className="px-4 py-3 hover:no-underline">
                <div className="flex items-center gap-3 w-full">
                  <Badge
                    variant={d.variant}
                    className="text-sm px-3 py-1 font-bold"
                  >
                    Day {d.day}
                  </Badge>
                  <span className="font-semibold text-card-foreground">
                    {d.label}
                  </span>
                  <Badge variant="outline" className="ml-auto mr-2 text-xs">
                    {d.touches.length} touch
                    {d.touches.length !== 1 ? "es" : ""}
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <CardContent className="pt-0 pb-3 space-y-2">
                  <Accordion multiple className="space-y-1.5">
                    {d.touches.map((t, j) => {
                      const Icon = iconMap[t.type] ?? MessageSquare;
                      return (
                        <AccordionItem key={j} value={j} className="border-none">
                          <div className="rounded-md border bg-muted/50">
                            <AccordionTrigger className="px-3 py-2 hover:no-underline">
                              <div className="flex items-center gap-3 w-full">
                                <Icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                                <Badge
                                  variant="outline"
                                  className="text-xs w-14 justify-center"
                                >
                                  {typeLabels[t.type]}
                                </Badge>
                                <span className="text-sm text-card-foreground">
                                  {t.label}
                                </span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="px-3 pb-3">
                                <EditableTemplate
                                  templateKey={`${storageKey}-d${d.day}-t${j}`}
                                  defaultValue={t.template}
                                  subject={t.subject}
                                />
                              </div>
                            </AccordionContent>
                          </div>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                  <Alert className="mt-2">
                    <Undo2 className="h-4 w-4" />
                    <AlertDescription>
                      If customer responds →{" "}
                      <strong>STOP automation</strong>, rep takes over
                      manually
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </AccordionContent>
            </Card>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
