import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("fmxCharters").order("desc").collect();
  },
});

export const upsert = mutation({
  args: {
    id: v.optional(v.id("fmxCharters")),
    dealershipName: v.string(),
    agreementDate: v.string(),
    dealerPrincipalName: v.string(),
    generalManagerName: v.string(),
    consultantName: v.string(),
    engagementStartDate: v.string(),
    initiatives: v.array(
      v.object({
        id: v.string(),
        title: v.string(),
        targetDate: v.string(),
        accepted: v.boolean(),
        notes: v.optional(v.string()),
      }),
    ),
    dpSignedName: v.string(),
    dpSignedDate: v.string(),
    gmSignedName: v.string(),
    gmSignedDate: v.string(),
  },
  handler: async (ctx, args) => {
    const data = {
      dealershipName: args.dealershipName,
      agreementDate: args.agreementDate,
      dealerPrincipalName: args.dealerPrincipalName,
      generalManagerName: args.generalManagerName,
      consultantName: args.consultantName,
      engagementStartDate: args.engagementStartDate,
      initiatives: args.initiatives,
      dpSignedName: args.dpSignedName,
      dpSignedDate: args.dpSignedDate,
      gmSignedName: args.gmSignedName,
      gmSignedDate: args.gmSignedDate,
      signedAt: new Date().toISOString(),
    };

    if (args.id) {
      await ctx.db.patch(args.id, data);
      return args.id;
    }

    return await ctx.db.insert("fmxCharters", data);
  },
});

export const remove = mutation({
  args: { id: v.id("fmxCharters") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});
