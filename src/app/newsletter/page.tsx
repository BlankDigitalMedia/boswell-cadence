import Newsletter from "@/components/Newsletter";
import PageHeader from "@/components/PageHeader";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

export default function NewsletterPage() {
  return (
    <>
      <PageHeader
        title="Newsletter & Compliance"
        description="After the 7-day window, leads enter the Sam Boswell Newsletter. Two sends per month, brand-level content."
        accent="gold"
      />
    <section className="py-12 md:py-16 bg-white">
      <div className="mx-auto max-w-5xl px-6">
        <div className="group flex items-center gap-2 mb-6" data-section="content-rotation">
          <CommentSectionIndicator sectionId="content-rotation" pageId="/newsletter" />
        </div>
        <div data-section="compliance">
          <div className="group flex items-center gap-2 mb-4">
            <h2 className="text-xl font-bold text-foreground">CAN-SPAM/TCPA Compliance</h2>
            <CommentSectionIndicator sectionId="compliance" pageId="/newsletter" />
          </div>
          <Newsletter />
        </div>
      </div>
    </section>
    </>
  );
}
