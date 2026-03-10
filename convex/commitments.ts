import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("commitments")
      .order("asc")
      .collect();
  },
});

export const upsert = mutation({
  args: {
    name: v.string(),
    role: v.string(),
    initials: v.object({
      speedToLead: v.optional(v.string()),
      cadenceConsistency: v.optional(v.string()),
      trainingDevelopment: v.optional(v.string()),
      toolAdoption: v.optional(v.string()),
      managementAccountability: v.optional(v.string()),
    }),
    signedName: v.string(),
    signedDate: v.string(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("commitments")
      .withIndex("by_name", (q) => q.eq("name", args.name))
      .first();

    const data = {
      name: args.name,
      role: args.role,
      initials: args.initials,
      signedName: args.signedName,
      signedDate: args.signedDate,
      signedAt: new Date().toISOString(),
    };

    if (existing) {
      await ctx.db.patch(existing._id, data);
      return existing._id;
    } else {
      return await ctx.db.insert("commitments", data);
    }
  },
});

export const remove = mutation({
  args: { id: v.id("commitments") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
