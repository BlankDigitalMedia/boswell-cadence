import Newsletter from "@/components/Newsletter";
import CommentSectionIndicator from "@/components/comments/CommentSectionIndicator";

export default function NewsletterPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-4xl px-4">
        <div className="group flex items-center gap-2" data-section="content-rotation">
          <h2 className="text-2xl font-bold text-foreground mb-2">Newsletter Phase (Day 8+)</h2>
          <CommentSectionIndicator sectionId="content-rotation" pageId="/newsletter" />
        </div>
        <p className="text-muted-foreground mb-8">
          After the 7-day window, leads enter the Sam Boswell Newsletter. Two sends per month, brand-level content.
        </p>
        <div data-section="compliance">
          <div className="group flex items-center gap-2 mb-4">
            <h2 className="text-xl font-bold text-foreground">CAN-SPAM/TCPA Compliance</h2>
            <CommentSectionIndicator sectionId="compliance" pageId="/newsletter" />
          </div>
          <Newsletter />
        </div>
      </div>
    </section>
  );
}
