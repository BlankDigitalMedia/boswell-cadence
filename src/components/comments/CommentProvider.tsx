"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import type { Id } from "../../../convex/_generated/dataModel";
import { useConvexAvailable } from "@/components/ConvexClientProvider";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface AuthorIdentity {
  name: string;
  setAt: string; // ISO timestamp
}

export interface Comment {
  id: string;
  _id: string; // Convex document ID
  pageId: string;
  sectionId: string | null;
  parentId: string | null;
  author: string;
  body: string;
  createdAt: string;
  resolved: boolean;
  resolvedBy: string | null;
  resolvedAt: string | null;
  replies: Comment[];
}

interface CommentContextValue {
  comments: Comment[];
  currentPageComments: Comment[];
  unresolvedCount: number;
  globalUnresolvedCount: number;
  author: AuthorIdentity | null;
  mounted: boolean;

  addComment: (body: string, sectionId?: string | null) => void;
  addReply: (parentId: string, body: string) => void;
  resolveComment: (id: string) => void;
  unresolveComment: (id: string) => void;
  deleteComment: (id: string) => void;
  setAuthorName: (name: string) => void;

  isPanelOpen: boolean;
  openPanel: (sectionFilter?: string | null) => void;
  closePanel: () => void;
  activeSectionFilter: string | null;
  setActiveSectionFilter: (id: string | null) => void;
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const CommentContext = createContext<CommentContextValue | null>(null);

export function useComments(): CommentContextValue {
  const ctx = useContext(CommentContext);
  if (!ctx) {
    throw new Error("useComments must be used within a <CommentProvider>");
  }
  return ctx;
}

// ---------------------------------------------------------------------------
// localStorage helpers (author identity only)
// ---------------------------------------------------------------------------

const AUTHOR_KEY = "boswell:author";

function loadAuthor(): AuthorIdentity | null {
  try {
    const raw = localStorage.getItem(AUTHOR_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthorIdentity;
  } catch {
    return null;
  }
}

function saveAuthor(author: AuthorIdentity): void {
  localStorage.setItem(AUTHOR_KEY, JSON.stringify(author));
}

// ---------------------------------------------------------------------------
// Build tree from flat Convex docs
// ---------------------------------------------------------------------------

function buildCommentTree(
  docs: Array<{
    _id: Id<"comments">;
    _creationTime: number;
    pageId: string;
    sectionId?: string;
    parentId?: Id<"comments">;
    author: string;
    body: string;
    resolved: boolean;
    resolvedBy?: string;
    resolvedAt?: string;
  }>,
): Comment[] {
  const byId = new Map<string, Comment>();
  const topLevel: Comment[] = [];

  // First pass: create Comment objects
  for (const doc of docs) {
    const comment: Comment = {
      id: doc._id,
      _id: doc._id,
      pageId: doc.pageId,
      sectionId: doc.sectionId ?? null,
      parentId: doc.parentId ?? null,
      author: doc.author,
      body: doc.body,
      createdAt: new Date(doc._creationTime).toISOString(),
      resolved: doc.resolved,
      resolvedBy: doc.resolvedBy ?? null,
      resolvedAt: doc.resolvedAt ?? null,
      replies: [],
    };
    byId.set(doc._id, comment);
  }

  // Second pass: nest replies
  for (const comment of byId.values()) {
    if (comment.parentId) {
      const parent = byId.get(comment.parentId);
      if (parent) {
        parent.replies.push(comment);
      }
    } else {
      topLevel.push(comment);
    }
  }

  return topLevel;
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

const noopCommentValue: CommentContextValue = {
  comments: [],
  currentPageComments: [],
  unresolvedCount: 0,
  globalUnresolvedCount: 0,
  author: null,
  mounted: false,
  addComment: () => {},
  addReply: () => {},
  resolveComment: () => {},
  unresolveComment: () => {},
  deleteComment: () => {},
  setAuthorName: () => {},
  isPanelOpen: false,
  openPanel: () => {},
  closePanel: () => {},
  activeSectionFilter: null,
  setActiveSectionFilter: () => {},
};

export default function CommentProvider({ children }: { children: React.ReactNode }) {
  const convexAvailable = useConvexAvailable();

  if (!convexAvailable) {
    return (
      <CommentContext.Provider value={noopCommentValue}>
        {children}
      </CommentContext.Provider>
    );
  }

  return <CommentProviderInner>{children}</CommentProviderInner>;
}

function CommentProviderInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const [author, setAuthor] = useState<AuthorIdentity | null>(null);
  const [mounted, setMounted] = useState(false);

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeSectionFilter, setActiveSectionFilter] = useState<string | null>(null);

  const allDocs = useQuery(api.comments.listAll);

  const addMutation = useMutation(api.comments.add);
  const resolveMutation = useMutation(api.comments.resolve);
  const unresolveMutation = useMutation(api.comments.unresolve);
  const removeMutation = useMutation(api.comments.remove);

  useEffect(() => {
    setAuthor(loadAuthor());
    setMounted(true);
  }, []);

  const comments = useMemo(() => {
    if (!allDocs) return [];
    return buildCommentTree(allDocs);
  }, [allDocs]);

  const currentPageComments = useMemo(
    () => comments.filter((c) => c.pageId === pathname),
    [comments, pathname],
  );

  const unresolvedCount = useMemo(
    () =>
      currentPageComments.filter((c) => c.parentId === null && !c.resolved).length,
    [currentPageComments],
  );

  const globalUnresolvedCount = useMemo(
    () => comments.filter((c) => c.parentId === null && !c.resolved).length,
    [comments],
  );

  const setAuthorName = useCallback((name: string) => {
    const identity: AuthorIdentity = { name, setAt: new Date().toISOString() };
    setAuthor(identity);
    saveAuthor(identity);
  }, []);

  const addComment = useCallback(
    (body: string, sectionId?: string | null) => {
      if (!author) return;
      addMutation({
        pageId: pathname,
        sectionId: sectionId ?? undefined,
        author: author.name,
        body,
      });
    },
    [author, pathname, addMutation],
  );

  const addReply = useCallback(
    (parentId: string, body: string) => {
      if (!author) return;
      addMutation({
        pageId: pathname,
        parentId: parentId as Id<"comments">,
        author: author.name,
        body,
      });
    },
    [author, pathname, addMutation],
  );

  const resolveComment = useCallback(
    (id: string) => {
      if (!author) return;
      resolveMutation({
        id: id as Id<"comments">,
        resolvedBy: author.name,
      });
    },
    [author, resolveMutation],
  );

  const unresolveComment = useCallback(
    (id: string) => {
      unresolveMutation({ id: id as Id<"comments"> });
    },
    [unresolveMutation],
  );

  const deleteComment = useCallback(
    (id: string) => {
      removeMutation({ id: id as Id<"comments"> });
    },
    [removeMutation],
  );

  const openPanel = useCallback((sectionFilter?: string | null) => {
    setActiveSectionFilter(sectionFilter ?? null);
    setIsPanelOpen(true);
  }, []);

  const closePanel = useCallback(() => {
    setIsPanelOpen(false);
  }, []);

  return (
    <CommentContext.Provider
      value={{
        comments,
        currentPageComments,
        unresolvedCount,
        globalUnresolvedCount,
        author,
        mounted,
        addComment,
        addReply,
        resolveComment,
        unresolveComment,
        deleteComment,
        setAuthorName,
        isPanelOpen,
        openPanel,
        closePanel,
        activeSectionFilter,
        setActiveSectionFilter,
      }}
    >
      {children}
    </CommentContext.Provider>
  );
}
