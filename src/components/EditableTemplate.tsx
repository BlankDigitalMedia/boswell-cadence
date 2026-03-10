"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Check, RotateCcw } from "lucide-react";

export default function EditableTemplate({
  templateKey,
  defaultValue,
  subject,
  isEditMode,
}: {
  templateKey: string;
  defaultValue: string;
  subject?: string;
  isEditMode?: boolean;
}) {
  const [value, setValue] = useState(defaultValue);
  const [subjectValue, setSubjectValue] = useState(subject ?? "");
  const [editing, setEditing] = useState(false);
  const [mounted, setMounted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(`template:${templateKey}`);
    if (saved) setValue(saved);
    const savedSubject = localStorage.getItem(`template:${templateKey}:subject`);
    if (savedSubject && subject) setSubjectValue(savedSubject);
    setMounted(true);
  }, [templateKey, subject]);

  useEffect(() => {
    if (editing && textareaRef.current) {
      const ta = textareaRef.current;
      ta.style.height = "auto";
      ta.style.height = ta.scrollHeight + "px";
    }
  }, [editing, value]);

  // Auto-save and exit editing when edit mode is turned off
  useEffect(() => {
    if (isEditMode === false && editing) {
      save();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEditMode]);

  const editHidden = isEditMode === false;

  const isModified = value !== defaultValue || (subject && subjectValue !== subject);

  function save() {
    localStorage.setItem(`template:${templateKey}`, value);
    if (subject) {
      localStorage.setItem(`template:${templateKey}:subject`, subjectValue);
    }
    setEditing(false);
  }

  function reset() {
    setValue(defaultValue);
    if (subject) setSubjectValue(subject);
    localStorage.removeItem(`template:${templateKey}`);
    localStorage.removeItem(`template:${templateKey}:subject`);
    setEditing(false);
  }

  if (!mounted) {
    return (
      <div className="space-y-2">
        {subject && (
          <div className="rounded-md bg-background px-3 py-2 border">
            <span className="text-xs font-medium text-muted-foreground">Subject: </span>
            <span className="text-sm font-medium text-card-foreground">{subject}</span>
          </div>
        )}
        <Card className="bg-background">
          <CardContent className="pt-4 pb-4">
            <pre className="font-mono text-sm leading-relaxed text-card-foreground whitespace-pre-wrap">
              {defaultValue}
            </pre>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {subject && (
        <div className="rounded-md bg-background px-3 py-2 border">
          <span className="text-xs font-medium text-muted-foreground">Subject: </span>
          {editing ? (
            <input
              type="text"
              value={subjectValue}
              onChange={(e) => setSubjectValue(e.target.value)}
              className="text-sm font-medium text-card-foreground bg-transparent border-b border-brand-red/50 outline-none w-full mt-1"
            />
          ) : (
            <span className="text-sm font-medium text-card-foreground">{subjectValue}</span>
          )}
        </div>
      )}
      <Card className="bg-background relative group">
        <CardContent className="pt-4 pb-4">
          {editing ? (
            <textarea
              ref={textareaRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="font-mono text-sm leading-relaxed text-card-foreground whitespace-pre-wrap w-full bg-transparent outline-none resize-none min-h-[100px]"
            />
          ) : (
            <pre className="font-mono text-sm leading-relaxed text-card-foreground whitespace-pre-wrap">
              {value}
            </pre>
          )}
          {!editHidden && (
            <div className="absolute top-2 right-2 flex items-center gap-1">
              {editing ? (
                <Button size="icon" variant="ghost" onClick={save} className="h-7 w-7" title="Save">
                  <Check className="h-3.5 w-3.5 text-green-500" />
                </Button>
              ) : (
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setEditing(true)}
                  className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Edit template"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
              )}
              {isModified && !editing && (
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={reset}
                  className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Reset to default"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-muted-foreground" />
                </Button>
              )}
            </div>
          )}
        </CardContent>
        {isModified && !editing && (
          <div className="absolute bottom-1 right-3">
            <span className="text-[10px] text-brand-red/60">edited</span>
          </div>
        )}
      </Card>
    </div>
  );
}
