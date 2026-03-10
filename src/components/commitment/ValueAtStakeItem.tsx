"use client";

import { Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface ValueAtStakeItemProps {
  id: string;
  stat: string;
  statLabel: string;
  title: string;
  description: string;
  source?: string;
  icon: LucideIcon;
  initial: string;
  onInitialChange: (value: string) => void;
  locked: boolean;
}

export default function ValueAtStakeItem({
  stat,
  statLabel,
  title,
  description,
  source,
  icon: Icon,
  initial,
  onInitialChange,
  locked,
}: ValueAtStakeItemProps) {
  const isInitialed = initial.trim().length > 0;

  return (
    <Card
      className={`flex flex-col sm:flex-row items-stretch gap-4 transition-colors ${
        isInitialed ? "border-l-4 border-l-green-500" : ""
      }`}
    >
      {/* Stat block */}
      <div className="flex flex-col items-center justify-center px-5 py-4 w-[140px] shrink-0">
        <span className="text-2xl md:text-3xl font-bold text-brand-red">
          {stat}
        </span>
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground text-center">
          {statLabel}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 py-4 pr-2">
        <div className="flex items-center gap-2 mb-1">
          <Icon className="h-4 w-4 text-brand-red" />
          <h3 className="font-semibold text-foreground text-sm">{title}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        {source && (
          <p className="text-xs text-muted-foreground/60 italic mt-1.5">{source}</p>
        )}
      </div>

      {/* Initial box */}
      <div className="flex flex-col items-center justify-center px-4 py-4 min-w-[72px] border-l border-border">
        <span className="text-[9px] uppercase tracking-wider text-muted-foreground mb-1">
          Initials
        </span>
        {locked ? (
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold text-foreground">{initial}</span>
            {isInitialed && <Check className="h-3.5 w-3.5 text-green-500" />}
          </div>
        ) : (
          <div className="relative">
            <input
              type="text"
              maxLength={4}
              value={initial}
              onChange={(e) => onInitialChange(e.target.value.toUpperCase())}
              className="w-12 h-8 text-center text-sm font-semibold border border-border rounded bg-secondary text-foreground focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
              placeholder="___"
            />
            {isInitialed && (
              <Check className="absolute -right-5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-green-500" />
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
