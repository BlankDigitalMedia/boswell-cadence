"use client";

import { MessageSquare } from "lucide-react";
import { useComments } from "@/components/comments/CommentProvider";

export default function CommentFAB() {
  const { unresolvedCount, mounted, openPanel } = useComments();

  if (!mounted) return null;

  return (
    <button
      onClick={() => openPanel()}
      className="no-print fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-brand-red text-white shadow-lg hover:bg-brand-red/90 transition-all duration-200 animate-in zoom-in-75"
      title="Open comments"
    >
      <MessageSquare className="h-5 w-5" />

      {unresolvedCount > 0 && (
        <span className="absolute -top-1 -right-1 flex min-w-5 h-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white ring-2 ring-background">
          {unresolvedCount}
        </span>
      )}
    </button>
  );
}
