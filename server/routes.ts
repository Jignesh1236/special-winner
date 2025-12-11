import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./auth";
import { insertSiteSchema, insertRequestSchema, insertUserProfileSchema, insertSocialLinksSchema, insertPortfolioItemSchema } from "@shared/schema";
import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User routes
  app.patch("/api/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { firstName, lastName, companyName, phoneNumber, bio } = req.body;
      const user = await storage.updateUser(userId, {
        firstName,
        lastName,
        companyName,
        phoneNumber,
        bio,
      });
      res.json(user);
    } catch (error) {
      console.error("Error updating user:", error);
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  // Profile routes
  app.get("/api/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const profile = await storage.getProfile(userId);
      res.json(profile || null);
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  app.patch("/api/profile", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const profile = await storage.upsertProfile({
        userId,
        ...req.body,
      });
      res.json(profile);
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Social links routes
  app.get("/api/social-links", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const links = await storage.getSocialLinks(userId);
      res.json(links || null);
    } catch (error) {
      console.error("Error fetching social links:", error);
      res.status(500).json({ message: "Failed to fetch social links" });
    }
  });

  app.patch("/api/social-links", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const links = await storage.upsertSocialLinks({
        userId,
        ...req.body,
      });
      res.json(links);
    } catch (error) {
      console.error("Error updating social links:", error);
      res.status(500).json({ message: "Failed to update social links" });
    }
  });

  // Portfolio routes
  app.get("/api/portfolio", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const items = await storage.getPortfolioItems(userId);
      res.json(items);
    } catch (error) {
      console.error("Error fetching portfolio:", error);
      res.status(500).json({ message: "Failed to fetch portfolio" });
    }
  });

  app.post("/api/portfolio", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const item = await storage.createPortfolioItem({
        userId,
        ...req.body,
      });
      res.json(item);
    } catch (error) {
      console.error("Error creating portfolio item:", error);
      res.status(500).json({ message: "Failed to create portfolio item" });
    }
  });

  app.patch("/api/portfolio/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const item = await storage.updatePortfolioItem(id, req.body);
      res.json(item);
    } catch (error) {
      console.error("Error updating portfolio item:", error);
      res.status(500).json({ message: "Failed to update portfolio item" });
    }
  });

  app.delete("/api/portfolio/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      await storage.deletePortfolioItem(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting portfolio item:", error);
      res.status(500).json({ message: "Failed to delete portfolio item" });
    }
  });

  // Sites routes
  app.get("/api/sites", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const userSites = await storage.getSites(userId);
      res.json(userSites);
    } catch (error) {
      console.error("Error fetching sites:", error);
      res.status(500).json({ message: "Failed to fetch sites" });
    }
  });

  app.post("/api/sites", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const site = await storage.createSite({
        userId,
        ...req.body,
      });

      // Create audit log
      await storage.createAuditLog({
        userId,
        action: "site_created",
        entityType: "site",
        entityId: site.id,
        details: { name: site.name },
      });

      res.json(site);
    } catch (error) {
      console.error("Error creating site:", error);
      res.status(500).json({ message: "Failed to create site" });
    }
  });

  app.patch("/api/sites/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const site = await storage.updateSite(id, req.body);
      res.json(site);
    } catch (error) {
      console.error("Error updating site:", error);
      res.status(500).json({ message: "Failed to update site" });
    }
  });

  // Requests routes
  app.get("/api/requests", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const userRequests = await storage.getRequests(userId);
      res.json(userRequests);
    } catch (error) {
      console.error("Error fetching requests:", error);
      res.status(500).json({ message: "Failed to fetch requests" });
    }
  });

  app.post("/api/requests", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const request = await storage.createRequest({
        userId,
        ...req.body,
      });

      // Create audit log
      await storage.createAuditLog({
        userId,
        action: "request_created",
        entityType: "request",
        entityId: request.id,
        details: { title: request.title, type: request.type },
      });

      res.json(request);
    } catch (error) {
      console.error("Error creating request:", error);
      res.status(500).json({ message: "Failed to create request" });
    }
  });

  app.patch("/api/requests/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const request = await storage.updateRequest(id, req.body);
      res.json(request);
    } catch (error) {
      console.error("Error updating request:", error);
      res.status(500).json({ message: "Failed to update request" });
    }
  });

  // AI Planning route
  app.post("/api/ai/generate-plan", isAuthenticated, async (req: any, res) => {
    try {
      const { requirements, language, buildMode, databaseOption } = req.body;

      const prompt = `You are an expert software architect. Analyze the user's requirements and generate a comprehensive architecture plan for their website/application.

The user wants to build a ${buildMode} website${databaseOption ? ` with ${databaseOption} database` : ""}.
Primary language: ${language}

User requirements: ${requirements}

Generate a JSON response with this exact structure:
{
  "summary": "Brief 2-3 sentence summary of the project",
  "techStack": ["array", "of", "technologies"],
  "features": [
    {"name": "Feature Name", "description": "Brief description"}
  ],
  "pages": [
    {"name": "Page Name", "description": "What this page does"}
  ],
  "timeline": "Estimated development time (e.g., '2-3 weeks')",
  "estimatedCost": "Cost estimate range (e.g., '$500-$1,500')"
}

Be realistic and practical. Include 4-6 features and 3-5 pages based on the requirements.
Return ONLY valid JSON, no markdown or extra text.`;

      const aiResponse = await fetch("https://text.pollinations.ai/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            { role: "system", content: "You are an expert software architect. Return only valid JSON." },
            { role: "user", content: prompt }
          ],
          model: "openai",
          jsonMode: true
        }),
      });

      if (!aiResponse.ok) {
        throw new Error("AI service request failed");
      }

      const content = await aiResponse.text();
      const cleanedContent = content.replace(/```json\n?|\n?```/g, "").trim();
      const plan = JSON.parse(cleanedContent);

      // Create audit log
      const userId = req.user.id;
      await storage.createAuditLog({
        userId,
        action: "ai_plan_generated",
        entityType: "ai_plan",
        details: { buildMode, language },
      });

      res.json(plan);
    } catch (error) {
      console.error("Error generating AI plan:", error);
      res.status(500).json({ message: "Failed to generate architecture plan" });
    }
  });

  // Admin middleware
  const isAdmin: typeof isAuthenticated = async (req: any, res, next) => {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const user = await storage.getUser(userId);
    if (user?.role !== "admin" && user?.role !== "super_admin") {
      return res.status(403).json({ message: "Forbidden: Admin access required" });
    }
    next();
  };

  // Admin routes
  app.get("/api/admin/users", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const allUsers = await storage.getAllUsers();
      res.json(allUsers);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  app.get("/api/admin/requests", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const allRequests = await storage.getAllRequests();
      res.json(allRequests);
    } catch (error) {
      console.error("Error fetching requests:", error);
      res.status(500).json({ message: "Failed to fetch requests" });
    }
  });

  app.get("/api/admin/logs", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const logs = await storage.getAuditLogs();
      res.json(logs);
    } catch (error) {
      console.error("Error fetching logs:", error);
      res.status(500).json({ message: "Failed to fetch logs" });
    }
  });

  app.patch("/api/admin/users/:id", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      const updatedUser = await storage.updateUser(id, req.body);

      // Create audit log
      await storage.createAuditLog({
        userId,
        action: "user_updated",
        entityType: "user",
        entityId: id,
        details: req.body,
      });

      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating user:", error);
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  app.patch("/api/admin/requests/:id", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const { id } = req.params;
      const request = await storage.updateRequest(id, req.body);

      // Create audit log
      await storage.createAuditLog({
        userId,
        action: "request_status_updated",
        entityType: "request",
        entityId: id,
        details: req.body,
      });

      res.json(request);
    } catch (error) {
      console.error("Error updating request:", error);
      res.status(500).json({ message: "Failed to update request" });
    }
  });

  // Admin approve request - creates a site from the request
  app.post("/api/admin/requests/:id/approve", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const adminUserId = req.user.id;
      const { id } = req.params;
      
      // Get the request
      const request = await storage.getRequest(id);
      if (!request) {
        return res.status(404).json({ message: "Request not found" });
      }

      if (request.type !== "new_site") {
        return res.status(400).json({ message: "Only new_site requests can be approved to create sites" });
      }

      // Create the site from the request data
      const site = await storage.createSite({
        userId: request.userId,
        name: request.title || `Site - ${new Date().toLocaleDateString()}`,
        status: "in_development",
        requirements: request.requirements,
        buildMode: request.buildMode,
        databaseOption: request.databaseOption,
        language: request.language,
        architecturePlan: request.architecturePlan,
      });

      // Update request status to development and link to site
      await storage.updateRequest(id, {
        status: "development",
        siteId: site.id,
      });

      // Create audit logs
      await storage.createAuditLog({
        userId: adminUserId,
        action: "request_approved",
        entityType: "request",
        entityId: id,
        details: { siteId: site.id },
      });

      await storage.createAuditLog({
        userId: adminUserId,
        action: "site_created_from_request",
        entityType: "site",
        entityId: site.id,
        details: { requestId: id, ownerUserId: request.userId },
      });

      res.json({ request: await storage.getRequest(id), site });
    } catch (error) {
      console.error("Error approving request:", error);
      res.status(500).json({ message: "Failed to approve request" });
    }
  });

  // Admin reject request
  app.post("/api/admin/requests/:id/reject", isAuthenticated, isAdmin, async (req: any, res) => {
    try {
      const adminUserId = req.user.id;
      const { id } = req.params;
      const { reason } = req.body;
      
      const request = await storage.updateRequest(id, {
        status: "received", // Reset to received or you could add a "rejected" status
      });

      await storage.createAuditLog({
        userId: adminUserId,
        action: "request_rejected",
        entityType: "request",
        entityId: id,
        details: { reason },
      });

      res.json(request);
    } catch (error) {
      console.error("Error rejecting request:", error);
      res.status(500).json({ message: "Failed to reject request" });
    }
  });

  return httpServer;
}
