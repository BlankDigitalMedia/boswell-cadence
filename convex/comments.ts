import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const listByPage = query({
  args: { pageId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("comments")
      .withIndex("by_page", (q) => q.eq("pageId", args.pageId))
      .collect();
  },
});

export const listAll = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("comments").collect();
  },
});

export const add = mutation({
  args: {
    pageId: v.string(),
    sectionId: v.optional(v.string()),
    parentId: v.optional(v.id("comments")),
    author: v.string(),
    body: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("comments", {
      pageId: args.pageId,
      sectionId: args.sectionId,
      parentId: args.parentId,
      author: args.author,
      body: args.body,
      resolved: false,
    });
  },
});

export const resolve = mutation({
  args: {
    id: v.id("comments"),
    resolvedBy: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      resolved: true,
      resolvedBy: args.resolvedBy,
      resolvedAt: new Date().toISOString(),
    });
  },
});

export const unresolve = mutation({
  args: { id: v.id("comments") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      resolved: false,
      resolvedBy: undefined,
      resolvedAt: undefined,
    });
  },
});

export const remove = mutation({
  args: { id: v.id("comments") },
  handler: async (ctx, args) => {
    // Check if this comment has replies
    const replies = await ctx.db
      .query("comments")
      .withIndex("by_parent", (q) => q.eq("parentId", args.id))
      .collect();

    if (replies.length > 0) {
      // Soft-delete: keep the record so replies still show
      await ctx.db.patch(args.id, {
        body: "[deleted]",
        author: "Deleted",
      });
    } else {
      await ctx.db.delete(args.id);
    }
  },
});
