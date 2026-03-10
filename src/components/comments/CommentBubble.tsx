"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useComments, type Comment } from "@/components/comments/CommentProvider";
import { formatTimestamp, getInitials, getAvatarColor } from "@/lib/comment-utils";

interface CommentBubbleProps {
  comment: Comment;
  isReply?: boolean;
  currentAuthor?: string;
}

export default function CommentBubble({
  comment,
  isReply = false,
  currentAuthor,
}: CommentBubbleProps) {
  const { deleteComment } = useComments();
  const isDeleted = comment.body === "[deleted]";
  const canDelete = !isDeleted && comment.author === currentAuthor;

  return (
    <div
      className={`group/bubble flex items-start gap-2.5 ${
        isReply ? "ml-8" : ""
      }`}
    >
      {/* Avatar */}
      <div
        className={`flex shrink-0 items-center justify-center rounded-full text-white font-medium ${
          isReply ? "h-6 w-6 text-[10px]" : "h-8 w-8 text-xs"
        }`}
        style={{ backgroundColor: getAvatarColor(comment.author) }}
      >
        {getInitials(comment.author)}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">
            {comment.author}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatTimestamp(comment.createdAt)}
          </span>

          {/* Delete button — hover to reveal */}
          {canDelete && (
            <Button
              variant="ghost"
              size="icon-xs"
              className="h-5 w-5 opacity-0 group-hover/bubble:opacity-100 transition-opacity ml-auto"
              onClick={() => deleteComment(comment.id)}
              title="Delete"
            >
              <Trash2 className="h-3 w-3 text-muted-foreground" />
            </Button>
          )}
        </div>

        {isDeleted ? (
          <p className="text-sm italic text-muted-foreground">[deleted]</p>
        ) : (
          <p className="text-sm text-foreground whitespace-pre-wrap break-words">
            {comment.body}
          </p>
        )}
      </div>
    </div>
  );
}
