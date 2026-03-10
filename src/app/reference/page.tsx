"use client";

import QuickReference from "@/components/QuickReference";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";
import { Printer } from "lucide-react";

export default function ReferencePage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <div className="group flex items-center justify-center gap-2 no-print" data-section="quick-ref">
          <h2 className="text-2xl font-bold text-foreground mb-2 text-center">Staff Quick Reference</h2>
          <CommentSectionIndicator sectionId="quick-ref" pageId="/reference" />
        </div>
        <p className="text-muted-foreground mb-6 text-center no-print">
          Print or save as PDF — laminate one for each salesperson.
        </p>
        <div className="flex justify-center mb-6 no-print">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2 text-sm font-medium text-white hover:bg-brand-red/90 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print / Save as PDF
          </button>
        </div>
        <QuickReference />
      </div>
    </section>
  );
}
