import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  comments: defineTable({
    pageId: v.string(),
    sectionId: v.optional(v.string()),
    parentId: v.optional(v.id("comments")),
    author: v.string(),
    body: v.string(),
    resolved: v.boolean(),
    resolvedBy: v.optional(v.string()),
    resolvedAt: v.optional(v.string()),
  })
    .index("by_page", ["pageId"])
    .index("by_parent", ["parentId"]),

  commitments: defineTable({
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
    signedAt: v.string(),
  }).index("by_name", ["name"]),

  fmxCharters: defineTable({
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
    signedAt: v.string(),
  }),
});
