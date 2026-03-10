import FlowChart from "@/components/FlowChart";
import PageHeader from "@/components/PageHeader";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

export default function CadencePage() {
  return (
    <>
      <PageHeader
        title="Internet Lead Cadence"
        description="Days 1–3: 3×3 cadence (text + call + email). Days 4–5: 2×2. Days 6–7: 1×1 value-driven touches. Day 8+: newsletter transition. Variables in [brackets] are auto-filled from the CRM."
        accent="red"
      />
      <section className="py-12 md:py-16 bg-white">
        <div className="mx-auto max-w-5xl px-6">
          <div className="group flex items-center gap-2 mb-6" data-section="flowchart">
            <CommentSectionIndicator sectionId="flowchart" pageId="/cadence" />
          </div>
          <FlowChart />
        </div>
      </section>
    </>
  );
}
