"use client";

import { useMemo } from "react";
import { MessageSquare } from "lucide-react";
import { useComments } from "@/components/comments/CommentProvider";

interface CommentSectionIndicatorProps {
  sectionId: string;
  pageId: string;
}

export default function CommentSectionIndicator({
  sectionId,
  pageId,
}: CommentSectionIndicatorProps) {
  const { comments, openPanel } = useComments();

  const count = useMemo(
    () =>
      comments.filter(
        (c) =>
          c.pageId === pageId &&
          c.sectionId === sectionId &&
          c.parentId === null &&
          !c.resolved,
      ).length,
    [comments, pageId, sectionId],
  );

  return (
    <button
      onClick={() => openPanel(sectionId)}
      className={`no-print inline-flex items-center gap-1 transition-opacity cursor-pointer ${
        count > 0
          ? "opacity-100"
          : "opacity-0 group-hover:opacity-100"
      }`}
      title={count > 0 ? `${count} comment${count !== 1 ? "s" : ""}` : "Add comment"}
    >
      <MessageSquare
        className={`h-3.5 w-3.5 ${
          count > 0
            ? "text-brand-red"
            : "text-muted-foreground"
        }`}
      />
      {count > 0 && (
        <span className="flex min-w-4 h-4 items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold text-white leading-none">
          {count}
        </span>
      )}
    </button>
  );
}
