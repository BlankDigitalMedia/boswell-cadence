"use client";

import { useState } from "react";
import { Check, MessageSquare, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useComments, type Comment } from "@/components/comments/CommentProvider";
import { getSectionsForPage } from "@/lib/page-sections";
import CommentBubble from "./CommentBubble";

interface CommentThreadProps {
  comment: Comment;
  replies: Comment[];
}

export default function CommentThread({ comment, replies }: CommentThreadProps) {
  const { resolveComment, unresolveComment, addReply, author } = useComments();
  const [showReply, setShowReply] = useState(false);
  const [replyText, setReplyText] = useState("");

  const sections = getSectionsForPage(comment.pageId);
  const sectionLabel = comment.sectionId
    ? sections.find((s) => s.id === comment.sectionId)?.label ?? null
    : null;

  function handleSubmitReply() {
    const trimmed = replyText.trim();
    if (!trimmed) return;
    addReply(comment.id, trimmed);
    setReplyText("");
    setShowReply(false);
  }

  function handleReplyKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleSubmitReply();
    }
  }

  return (
    <div
      className={`space-y-3 transition-opacity ${
        comment.resolved ? "opacity-60 hover:opacity-100" : ""
      }`}
    >
      {/* Section badge */}
      {sectionLabel && (
        <Badge variant="secondary" className="text-[10px] mb-1">
          {sectionLabel}
        </Badge>
      )}

      {/* Main comment */}
      <CommentBubble
        comment={comment}
        currentAuthor={author?.name}
      />

      {/* Replies */}
      {replies.map((reply) => (
        <CommentBubble
          key={reply.id}
          comment={reply}
          isReply
          currentAuthor={author?.name}
        />
      ))}

      {/* Actions row */}
      <div className="flex items-center gap-2 ml-10">
        {comment.resolved ? (
          <>
            <span className="text-xs text-green-600 dark:text-green-400">
              <Check className="inline h-3 w-3 mr-0.5" />
              Resolved by {comment.resolvedBy}
            </span>
            <Button
              variant="ghost"
              size="xs"
              className="text-xs text-muted-foreground"
              onClick={() => unresolveComment(comment.id)}
            >
              <RotateCcw className="h-3 w-3 mr-1" />
              Reopen
            </Button>
          </>
        ) : (
          <Button
            variant="ghost"
            size="xs"
            className="text-xs text-muted-foreground"
            onClick={() => resolveComment(comment.id)}
          >
            <Check className="h-3 w-3 mr-1" />
            Resolve
          </Button>
        )}

        {!showReply && (
          <Button
            variant="ghost"
            size="xs"
            className="text-xs text-muted-foreground"
            onClick={() => setShowReply(true)}
          >
            <MessageSquare className="h-3 w-3 mr-1" />
            Reply
          </Button>
        )}
      </div>

      {/* Reply input */}
      {showReply && (
        <div className="ml-10 space-y-2">
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onKeyDown={handleReplyKeyDown}
            placeholder="Write a reply..."
            className="w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none min-h-[60px] focus:ring-1 focus:ring-ring"
            rows={2}
          />
          <div className="flex items-center gap-2">
            <Button
              size="xs"
              onClick={handleSubmitReply}
              disabled={!replyText.trim()}
            >
              Submit
            </Button>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => {
                setShowReply(false);
                setReplyText("");
              }}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      <Separator />
    </div>
  );
}
