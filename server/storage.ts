import {
  users,
  userProfiles,
  socialLinks,
  portfolioItems,
  sites,
  requests,
  auditLogs,
  type User,
  type UpsertUser,
  type UserProfile,
  type InsertUserProfile,
  type SocialLinks,
  type InsertSocialLinks,
  type PortfolioItem,
  type InsertPortfolioItem,
  type Site,
  type InsertSite,
  type Request,
  type InsertRequest,
  type AuditLog,
  type InsertAuditLog,
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByGoogleId(googleId: string): Promise<User | undefined>;
  getUserByGithubId(githubId: string): Promise<User | undefined>;
  createUser(user: UpsertUser): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUser(id: string, data: Partial<UpsertUser>): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;

  // Profile operations
  getProfile(userId: string): Promise<UserProfile | undefined>;
  upsertProfile(data: InsertUserProfile): Promise<UserProfile>;

  // Social links operations
  getSocialLinks(userId: string): Promise<SocialLinks | undefined>;
  upsertSocialLinks(data: InsertSocialLinks): Promise<SocialLinks>;

  // Portfolio operations
  getPortfolioItems(userId: string): Promise<PortfolioItem[]>;
  createPortfolioItem(data: InsertPortfolioItem): Promise<PortfolioItem>;
  updatePortfolioItem(id: string, data: Partial<InsertPortfolioItem>): Promise<PortfolioItem | undefined>;
  deletePortfolioItem(id: string): Promise<boolean>;

  // Site operations
  getSites(userId: string): Promise<Site[]>;
  getAllSites(): Promise<Site[]>;
  getSite(id: string): Promise<Site | undefined>;
  createSite(data: InsertSite): Promise<Site>;
  updateSite(id: string, data: Partial<InsertSite>): Promise<Site | undefined>;

  // Request operations
  getRequests(userId: string): Promise<Request[]>;
  getAllRequests(): Promise<Request[]>;
  getRequest(id: string): Promise<Request | undefined>;
  createRequest(data: InsertRequest): Promise<Request>;
  updateRequest(id: string, data: Partial<InsertRequest>): Promise<Request | undefined>;

  // Audit log operations
  createAuditLog(data: InsertAuditLog): Promise<AuditLog>;
  getAuditLogs(): Promise<AuditLog[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getUserByGoogleId(googleId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.googleId, googleId));
    return user;
  }

  async getUserByGithubId(githubId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.githubId, githubId));
    return user;
  }

  async createUser(userData: UpsertUser): Promise<User> {
    const [user] = await db.insert(users).values(userData).returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUser(id: string, data: Partial<UpsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  // Profile operations
  async getProfile(userId: string): Promise<UserProfile | undefined> {
    const [profile] = await db.select().from(userProfiles).where(eq(userProfiles.userId, userId));
    return profile;
  }

  async upsertProfile(data: InsertUserProfile): Promise<UserProfile> {
    const existing = await this.getProfile(data.userId);
    if (existing) {
      const [profile] = await db
        .update(userProfiles)
        .set({ 
          theme: data.theme,
          layout: data.layout,
          customBannerUrl: data.customBannerUrl,
          presetBanner: data.presetBanner,
          sectionsOrder: data.sectionsOrder,
          enabledSections: data.enabledSections,
          activityVisibility: data.activityVisibility,
          emailNotifications: data.emailNotifications,
          securityAlerts: data.securityAlerts,
          updatedAt: new Date() 
        })
        .where(eq(userProfiles.userId, data.userId))
        .returning();
      return profile;
    }
    const [profile] = await db.insert(userProfiles).values({
      userId: data.userId,
      theme: data.theme,
      layout: data.layout,
      customBannerUrl: data.customBannerUrl,
      presetBanner: data.presetBanner,
      sectionsOrder: data.sectionsOrder,
      enabledSections: data.enabledSections,
      activityVisibility: data.activityVisibility,
      emailNotifications: data.emailNotifications,
      securityAlerts: data.securityAlerts,
    }).returning();
    return profile;
  }

  // Social links operations
  async getSocialLinks(userId: string): Promise<SocialLinks | undefined> {
    const [links] = await db.select().from(socialLinks).where(eq(socialLinks.userId, userId));
    return links;
  }

  async upsertSocialLinks(data: InsertSocialLinks): Promise<SocialLinks> {
    const existing = await this.getSocialLinks(data.userId);
    if (existing) {
      const [links] = await db
        .update(socialLinks)
        .set({ ...data, updatedAt: new Date() })
        .where(eq(socialLinks.userId, data.userId))
        .returning();
      return links;
    }
    const [links] = await db.insert(socialLinks).values(data).returning();
    return links;
  }

  // Portfolio operations
  async getPortfolioItems(userId: string): Promise<PortfolioItem[]> {
    return await db.select().from(portfolioItems).where(eq(portfolioItems.userId, userId));
  }

  async createPortfolioItem(data: InsertPortfolioItem): Promise<PortfolioItem> {
    const [item] = await db.insert(portfolioItems).values(data).returning();
    return item;
  }

  async updatePortfolioItem(id: string, data: Partial<InsertPortfolioItem>): Promise<PortfolioItem | undefined> {
    const [item] = await db
      .update(portfolioItems)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(portfolioItems.id, id))
      .returning();
    return item;
  }

  async deletePortfolioItem(id: string): Promise<boolean> {
    const result = await db.delete(portfolioItems).where(eq(portfolioItems.id, id));
    return true;
  }

  // Site operations
  async getSites(userId: string): Promise<Site[]> {
    return await db.select().from(sites).where(eq(sites.userId, userId));
  }

  async getAllSites(): Promise<Site[]> {
    return await db.select().from(sites);
  }

  async getSite(id: string): Promise<Site | undefined> {
    const [site] = await db.select().from(sites).where(eq(sites.id, id));
    return site;
  }

  async createSite(data: InsertSite): Promise<Site> {
    const [site] = await db.insert(sites).values({
      userId: data.userId,
      name: data.name,
      status: data.status,
      liveLink: data.liveLink,
      previewLink: data.previewLink,
      deliveryDate: data.deliveryDate,
      buildMode: data.buildMode,
      databaseOption: data.databaseOption,
      requirements: data.requirements,
      architecturePlan: data.architecturePlan,
      language: data.language,
    }).returning();
    return site;
  }

  async updateSite(id: string, data: Partial<InsertSite>): Promise<Site | undefined> {
    const updateData: any = { updatedAt: new Date() };
    if (data.name !== undefined) updateData.name = data.name;
    if (data.status !== undefined) updateData.status = data.status;
    if (data.liveLink !== undefined) updateData.liveLink = data.liveLink;
    if (data.previewLink !== undefined) updateData.previewLink = data.previewLink;
    if (data.deliveryDate !== undefined) updateData.deliveryDate = data.deliveryDate;
    if (data.buildMode !== undefined) updateData.buildMode = data.buildMode;
    if (data.databaseOption !== undefined) updateData.databaseOption = data.databaseOption;
    if (data.requirements !== undefined) updateData.requirements = data.requirements;
    if (data.architecturePlan !== undefined) updateData.architecturePlan = data.architecturePlan;
    if (data.language !== undefined) updateData.language = data.language;
    
    const [site] = await db
      .update(sites)
      .set(updateData)
      .where(eq(sites.id, id))
      .returning();
    return site;
  }

  // Request operations
  async getRequests(userId: string): Promise<Request[]> {
    return await db.select().from(requests).where(eq(requests.userId, userId));
  }

  async getAllRequests(): Promise<Request[]> {
    return await db.select().from(requests);
  }

  async getRequest(id: string): Promise<Request | undefined> {
    const [request] = await db.select().from(requests).where(eq(requests.id, id));
    return request;
  }

  async createRequest(data: InsertRequest): Promise<Request> {
    const [request] = await db.insert(requests).values({
      userId: data.userId,
      siteId: data.siteId,
      type: data.type,
      priority: data.priority,
      status: data.status,
      assignedTeam: data.assignedTeam,
      title: data.title,
      description: data.description,
      buildMode: data.buildMode,
      databaseOption: data.databaseOption,
      requirements: data.requirements,
      architecturePlan: data.architecturePlan,
      language: data.language,
    }).returning();
    return request;
  }

  async updateRequest(id: string, data: Partial<InsertRequest>): Promise<Request | undefined> {
    const updateData: any = { updatedAt: new Date() };
    if (data.siteId !== undefined) updateData.siteId = data.siteId;
    if (data.type !== undefined) updateData.type = data.type;
    if (data.priority !== undefined) updateData.priority = data.priority;
    if (data.status !== undefined) updateData.status = data.status;
    if (data.assignedTeam !== undefined) updateData.assignedTeam = data.assignedTeam;
    if (data.title !== undefined) updateData.title = data.title;
    if (data.description !== undefined) updateData.description = data.description;
    if (data.buildMode !== undefined) updateData.buildMode = data.buildMode;
    if (data.databaseOption !== undefined) updateData.databaseOption = data.databaseOption;
    if (data.requirements !== undefined) updateData.requirements = data.requirements;
    if (data.architecturePlan !== undefined) updateData.architecturePlan = data.architecturePlan;
    if (data.language !== undefined) updateData.language = data.language;
    
    const [request] = await db
      .update(requests)
      .set(updateData)
      .where(eq(requests.id, id))
      .returning();
    return request;
  }

  // Audit log operations
  async createAuditLog(data: InsertAuditLog): Promise<AuditLog> {
    const [log] = await db.insert(auditLogs).values(data).returning();
    return log;
  }

  async getAuditLogs(): Promise<AuditLog[]> {
    return await db.select().from(auditLogs);
  }
}

export const storage = new DatabaseStorage();
