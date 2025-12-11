import { sql } from "drizzle-orm";
import { relations } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  timestamp,
  boolean,
  integer,
  jsonb,
  index,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)]
);

// User roles enum values
export const userRoles = ["user", "admin", "super_admin", "developer_team", "review_team"] as const;
export type UserRole = (typeof userRoles)[number];

// Profile themes
export const profileThemes = ["light_theme", "dark_theme", "gradient_theme", "minimal_theme", "enterprise_theme"] as const;
export type ProfileTheme = (typeof profileThemes)[number];

// Profile layouts
export const profileLayouts = ["standard_layout", "compact_layout", "card_layout", "two_column_layout"] as const;
export type ProfileLayout = (typeof profileLayouts)[number];

// Preset banners
export const presetBanners = ["abstract", "modern", "tech", "minimal", "geometric"] as const;
export type PresetBanner = (typeof presetBanners)[number];

// Site statuses
export const siteStatuses = ["pending", "in_development", "preview_ready", "live", "paused", "archived"] as const;
export type SiteStatus = (typeof siteStatuses)[number];

// Request types
export const requestTypes = ["new_site", "feature_request", "bug_fix", "content_update", "design_change", "support"] as const;
export type RequestType = (typeof requestTypes)[number];

// Request priorities
export const requestPriorities = ["low", "medium", "high", "urgent"] as const;
export type RequestPriority = (typeof requestPriorities)[number];

// Request statuses (workflow states)
export const requestStatuses = ["received", "in_review", "awaiting_user_clarification", "approved", "development", "preview_ready", "delivered"] as const;
export type RequestStatus = (typeof requestStatuses)[number];

// Build modes
export const buildModes = ["static", "dynamic"] as const;
export type BuildMode = (typeof buildModes)[number];

// Database options for dynamic builds
export const databaseOptions = ["mongodb", "supabase", "postgres_cluster"] as const;
export type DatabaseOption = (typeof databaseOptions)[number];

// Auth providers
export const authProviders = ["email", "google", "github"] as const;
export type AuthProvider = (typeof authProviders)[number];

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  password: varchar("password"),
  authProvider: varchar("auth_provider").$type<AuthProvider>().default("email").notNull(),
  googleId: varchar("google_id").unique(),
  githubId: varchar("github_id").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  companyName: varchar("company_name"),
  phoneNumber: varchar("phone_number"),
  bio: text("bio"),
  role: varchar("role").$type<UserRole>().default("user").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User profiles table (customization settings)
export const userProfiles = pgTable("user_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  theme: varchar("theme").$type<ProfileTheme>().default("light_theme").notNull(),
  layout: varchar("layout").$type<ProfileLayout>().default("standard_layout").notNull(),
  customBannerUrl: text("custom_banner_url"),
  presetBanner: varchar("preset_banner").$type<PresetBanner>(),
  sectionsOrder: text("sections_order").array().default(sql`ARRAY['skills', 'portfolio', 'social_links', 'experience', 'achievements']`),
  enabledSections: text("enabled_sections").array().default(sql`ARRAY['skills', 'portfolio', 'social_links']`),
  activityVisibility: boolean("activity_visibility").default(true),
  emailNotifications: boolean("email_notifications").default(true),
  securityAlerts: boolean("security_alerts").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Social links table
export const socialLinks = pgTable("social_links", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  linkedin: text("linkedin"),
  twitter: text("twitter"),
  github: text("github"),
  instagram: text("instagram"),
  websiteUrl: text("website_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Portfolio items table
export const portfolioItems = pgTable("portfolio_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title").notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
  externalLink: text("external_link"),
  tags: text("tags").array().default(sql`ARRAY[]::text[]`),
  displayOrder: integer("display_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Sites table
export const sites = pgTable("sites", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name").notNull(),
  status: varchar("status").$type<SiteStatus>().default("pending").notNull(),
  liveLink: text("live_link"),
  previewLink: text("preview_link"),
  deliveryDate: timestamp("delivery_date"),
  buildMode: varchar("build_mode").$type<BuildMode>().default("static"),
  databaseOption: varchar("database_option").$type<DatabaseOption>(),
  requirements: text("requirements"),
  architecturePlan: jsonb("architecture_plan"),
  language: varchar("language").default("en"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Requests table
export const requests = pgTable("requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  siteId: varchar("site_id").references(() => sites.id, { onDelete: "set null" }),
  type: varchar("type").$type<RequestType>().notNull(),
  priority: varchar("priority").$type<RequestPriority>().default("medium").notNull(),
  status: varchar("status").$type<RequestStatus>().default("received").notNull(),
  assignedTeam: varchar("assigned_team"),
  title: varchar("title").notNull(),
  description: text("description"),
  // Plan submission data
  buildMode: varchar("build_mode").$type<BuildMode>(),
  databaseOption: varchar("database_option").$type<DatabaseOption>(),
  requirements: text("requirements"),
  architecturePlan: jsonb("architecture_plan"),
  language: varchar("language"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Admin/Audit logs table
export const auditLogs = pgTable("audit_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id, { onDelete: "set null" }),
  action: varchar("action").notNull(),
  entityType: varchar("entity_type"),
  entityId: varchar("entity_id"),
  details: jsonb("details"),
  ipAddress: varchar("ip_address"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  profile: one(userProfiles, {
    fields: [users.id],
    references: [userProfiles.userId],
  }),
  socialLinks: one(socialLinks, {
    fields: [users.id],
    references: [socialLinks.userId],
  }),
  portfolioItems: many(portfolioItems),
  sites: many(sites),
  requests: many(requests),
  auditLogs: many(auditLogs),
}));

export const userProfilesRelations = relations(userProfiles, ({ one }) => ({
  user: one(users, {
    fields: [userProfiles.userId],
    references: [users.id],
  }),
}));

export const socialLinksRelations = relations(socialLinks, ({ one }) => ({
  user: one(users, {
    fields: [socialLinks.userId],
    references: [users.id],
  }),
}));

export const portfolioItemsRelations = relations(portfolioItems, ({ one }) => ({
  user: one(users, {
    fields: [portfolioItems.userId],
    references: [users.id],
  }),
}));

export const sitesRelations = relations(sites, ({ one, many }) => ({
  user: one(users, {
    fields: [sites.userId],
    references: [users.id],
  }),
  requests: many(requests),
}));

export const requestsRelations = relations(requests, ({ one }) => ({
  user: one(users, {
    fields: [requests.userId],
    references: [users.id],
  }),
  site: one(sites, {
    fields: [requests.siteId],
    references: [sites.id],
  }),
}));

export const auditLogsRelations = relations(auditLogs, ({ one }) => ({
  user: one(users, {
    fields: [auditLogs.userId],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true, updatedAt: true });
export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({ id: true, createdAt: true, updatedAt: true });
export const insertSocialLinksSchema = createInsertSchema(socialLinks).omit({ id: true, createdAt: true, updatedAt: true });
export const insertPortfolioItemSchema = createInsertSchema(portfolioItems).omit({ id: true, createdAt: true, updatedAt: true });
export const insertSiteSchema = createInsertSchema(sites).omit({ id: true, createdAt: true, updatedAt: true });
export const insertRequestSchema = createInsertSchema(requests).omit({ id: true, createdAt: true, updatedAt: true });
export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({ id: true, createdAt: true });

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpsertUser = typeof users.$inferInsert;

export type UserProfile = typeof userProfiles.$inferSelect;
export type InsertUserProfile = z.infer<typeof insertUserProfileSchema>;

export type SocialLinks = typeof socialLinks.$inferSelect;
export type InsertSocialLinks = z.infer<typeof insertSocialLinksSchema>;

export type PortfolioItem = typeof portfolioItems.$inferSelect;
export type InsertPortfolioItem = z.infer<typeof insertPortfolioItemSchema>;

export type Site = typeof sites.$inferSelect;
export type InsertSite = z.infer<typeof insertSiteSchema>;

export type Request = typeof requests.$inferSelect;
export type InsertRequest = z.infer<typeof insertRequestSchema>;

export type AuditLog = typeof auditLogs.$inferSelect;
export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
