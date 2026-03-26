"use client";

import QuickReference from "@/components/QuickReference";
import PageHeader from "@/components/PageHeader";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";
import { Printer } from "lucide-react";

export default function ReferencePage() {
  return (
    <>
      <div className="no-print">
        <PageHeader
          title="Staff Quick Reference"
          description="Print or save as PDF — laminate one for each salesperson."
          accent="gold"
        />
      </div>
      <section className="py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-5xl px-6">
        <div className="group flex items-center gap-2 mb-6 no-print" data-section="quick-ref">
          <CommentSectionIndicator sectionId="quick-ref" pageId="/reference" />
        </div>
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
    </>
  );
}
