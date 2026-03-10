import FlowChart from "@/components/FlowChart";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

export default function CadencePage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <div className="group flex items-center gap-2 mb-3" data-section="flowchart">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">
            Internet Lead Cadence (Days 1-7)
          </h1>
          <CommentSectionIndicator sectionId="flowchart" pageId="/cadence" />
        </div>
        <p className="text-muted-foreground mb-8 max-w-2xl">
          Days 1-3: 3×3 cadence (text + call + email). Days 4-5: 2×2 cadence.
          Days 6-7: 1×1 value-driven touches. Day 8+: newsletter transition.
          All messaging steers toward a phone conversation. Variables in [brackets] are auto-filled from the CRM.
        </p>
        <FlowChart />
      </div>
    </section>
  );
}
