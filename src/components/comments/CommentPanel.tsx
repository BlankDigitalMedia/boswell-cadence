"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Pencil, Send } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useComments } from "@/components/comments/CommentProvider";
import { getSectionsForPage, PAGE_NAMES } from "@/lib/page-sections";
import CommentThread from "./CommentThread";

export default function CommentPanel() {
  const pathname = usePathname();
  const {
    currentPageComments,
    author,
    isPanelOpen,
    closePanel,
    activeSectionFilter,
    setActiveSectionFilter,
    addComment,
    setAuthorName,
  } = useComments();

  const [activeTab, setActiveTab] = useState<string>("open");
  const [composerBody, setComposerBody] = useState("");
  const [composerSection, setComposerSection] = useState<string>("");
  const [nameInput, setNameInput] = useState("");
  const [editingName, setEditingName] = useState(false);
  const [editNameValue, setEditNameValue] = useState("");
  const pendingSubmitRef = useRef<{ body: string; section: string } | null>(null);

  // Auto-submit after first-time name entry: once author becomes available
  // and we have a pending submission, fire addComment automatically.
  useEffect(() => {
    if (author && pendingSubmitRef.current) {
      const { body, section } = pendingSubmitRef.current;
      pendingSubmitRef.current = null;
      addComment(body, section || null);
      setComposerBody("");
    }
  }, [author, addComment]);

  const sections = getSectionsForPage(pathname);
  const pageName = PAGE_NAMES[pathname] ?? "Page";

  // Top-level comments only (parentId === null)
  const topLevelComments = useMemo(
    () => currentPageComments.filter((c) => c.parentId === null),
    [currentPageComments],
  );

  // Filter by resolved status and section
  const filteredOpen = useMemo(() => {
    let list = topLevelComments.filter((c) => !c.resolved);
    if (activeSectionFilter) {
      list = list.filter((c) => c.sectionId === activeSectionFilter);
    }
    return list.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [topLevelComments, activeSectionFilter]);

  const filteredResolved = useMemo(() => {
    let list = topLevelComments.filter((c) => c.resolved);
    if (activeSectionFilter) {
      list = list.filter((c) => c.sectionId === activeSectionFilter);
    }
    return list.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [topLevelComments, activeSectionFilter]);

  function handleSubmit() {
    const body = composerBody.trim();
    if (!body) return;

    if (author) {
      // Author already set — post immediately
      const sectionId = composerSection || null;
      addComment(body, sectionId);
      setComposerBody("");
    } else {
      // First-time: set author name and queue the comment for auto-submit.
      // addComment depends on the author state, which won't update until
      // the next render. We store the pending body in a ref so the useEffect
      // above can fire addComment once the author becomes available.
      const name = nameInput.trim();
      if (!name) return;
      pendingSubmitRef.current = { body, section: composerSection };
      setAuthorName(name);
      setNameInput("");
    }
  }

  function handleComposerKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    }
  }

  function handleStartEditName() {
    if (author) {
      setEditNameValue(author.name);
      setEditingName(true);
    }
  }

  function handleSaveEditName() {
    const name = editNameValue.trim();
    if (name) {
      setAuthorName(name);
    }
    setEditingName(false);
  }

  return (
    <div className="no-print">
      <Sheet open={isPanelOpen} onOpenChange={(open) => !open && closePanel()}>
        <SheetContent
          side="right"
          className="bg-background sm:max-w-md flex flex-col"
        >
          <SheetHeader>
            <SheetTitle>Comments</SheetTitle>
            <SheetDescription className="flex items-center gap-2">
              <span>{pageName}</span>
              {author && !editingName && (
                <>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-foreground font-medium text-xs">
                    {author.name}
                  </span>
                  <button
                    onClick={handleStartEditName}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    title="Change name"
                  >
                    <Pencil className="h-3 w-3" />
                  </button>
                </>
              )}
              {editingName && (
                <span className="flex items-center gap-1">
                  <input
                    type="text"
                    value={editNameValue}
                    onChange={(e) => setEditNameValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSaveEditName();
                      if (e.key === "Escape") setEditingName(false);
                    }}
                    className="h-6 w-28 rounded border bg-background px-1.5 text-xs text-foreground outline-none focus:ring-1 focus:ring-ring"
                    autoFocus
                  />
                  <Button size="icon-xs" variant="ghost" onClick={handleSaveEditName}>
                    <Send className="h-3 w-3" />
                  </Button>
                </span>
              )}
            </SheetDescription>
          </SheetHeader>

          <Separator />

          {/* Section filter */}
          {sections.length > 0 && (
            <div className="px-4">
              <select
                value={activeSectionFilter ?? ""}
                onChange={(e) =>
                  setActiveSectionFilter(e.target.value || null)
                }
                className="w-full h-7 rounded-md border bg-background px-2 text-xs text-foreground outline-none focus:ring-1 focus:ring-ring"
              >
                <option value="">All sections</option>
                {sections.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Tabs */}
          <Tabs
            value={activeTab}
            onValueChange={(val) => setActiveTab(val as string)}
            className="flex-1 flex flex-col min-h-0 px-4"
          >
            <TabsList>
              <TabsTrigger value="open">
                Open ({filteredOpen.length})
              </TabsTrigger>
              <TabsTrigger value="resolved">
                Resolved ({filteredResolved.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="open" className="flex-1 overflow-y-auto mt-3">
              {filteredOpen.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground text-sm">
                  <p>No open comments</p>
                  <p className="text-xs mt-1">
                    Start a discussion below
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOpen.map((comment) => (
                    <CommentThread
                      key={comment.id}
                      comment={comment}
                      replies={comment.replies}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="resolved" className="flex-1 overflow-y-auto mt-3">
              {filteredResolved.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-muted-foreground text-sm">
                  <p>No resolved comments</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredResolved.map((comment) => (
                    <CommentThread
                      key={comment.id}
                      comment={comment}
                      replies={comment.replies}
                    />
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>

          {/* Composer */}
          <div className="border-t p-4 space-y-2">
            {!author && (
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Your name"
                className="w-full h-8 rounded-md border bg-background px-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-ring"
              />
            )}

            {author && sections.length > 0 && (
              <select
                value={composerSection}
                onChange={(e) => setComposerSection(e.target.value)}
                className="w-full h-7 rounded-md border bg-background px-2 text-xs text-foreground outline-none focus:ring-1 focus:ring-ring"
              >
                <option value="">General</option>
                {sections.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            )}

            <textarea
              value={composerBody}
              onChange={(e) => setComposerBody(e.target.value)}
              onKeyDown={handleComposerKeyDown}
              placeholder="Add a comment..."
              className="w-full rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none resize-none min-h-[60px] focus:ring-1 focus:ring-ring"
              rows={2}
            />

            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">
                {typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.userAgent)
                  ? "Cmd"
                  : "Ctrl"}
                +Enter to submit
              </span>
              <Button
                size="sm"
                onClick={handleSubmit}
                disabled={
                  !composerBody.trim() || (!author && !nameInput.trim())
                }
              >
                <Send className="h-3.5 w-3.5 mr-1" />
                Submit
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
