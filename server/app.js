import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { z } from "zod";
import { currentUser, login, logout, requireAuth } from "./auth.js";
import { registerCrudRoutes } from "./crud.js";
import { prisma, serialize } from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

export function createApp() {
  const app = express();
  const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

  app.use(
    helmet({
      contentSecurityPolicy: false
    })
  );
  app.use(
    cors({
      origin: clientOrigin,
      credentials: true
    })
  );
  app.use(express.json());
  app.use(cookieParser());
  app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

  app.get("/api/health", (_req, res) => res.json({ ok: true }));
  app.post("/api/auth/login", login);
  app.post("/api/auth/logout", logout);
  app.get("/api/me", requireAuth, currentUser);

  app.use("/api", requireAuth);

  app.get("/api/dashboard", async (_req, res, next) => {
    try {
      const [phases, tasks, purchases, recipes, licenses, locations, notes] = await Promise.all([
        prisma.phase.findMany({ orderBy: { sortOrder: "asc" }, include: { tasks: true } }),
        prisma.task.findMany({ orderBy: [{ priority: "desc" }, { createdAt: "asc" }], include: { phase: true } }),
        prisma.purchase.findMany(),
        prisma.recipe.findMany({ orderBy: { name: "asc" } }),
        prisma.licenseItem.findMany({ orderBy: [{ priority: "desc" }, { createdAt: "asc" }] }),
        prisma.locationLead.findMany({ orderBy: { updatedAt: "desc" } }),
        prisma.note.findMany({ where: { pinned: true }, orderBy: { updatedAt: "desc" } })
      ]);

      const totalTasks = tasks.length;
      const doneTasks = tasks.filter((task) => task.status === "DONE").length;
      const overdueTasks = tasks.filter(
        (task) => task.dueDate && task.status !== "DONE" && new Date(task.dueDate) < new Date()
      );
      const nextActions = tasks
        .filter((task) => task.status !== "DONE")
        .slice(0, 8);
      const budget = purchases.reduce(
        (sum, purchase) => ({
          estimated: sum.estimated + Number(purchase.estimatedCost),
          actual: sum.actual + Number(purchase.actualCost)
        }),
        { estimated: 0, actual: 0 }
      );

      res.json(
        serialize({
          stats: {
            totalTasks,
            doneTasks,
            progress: totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0,
            overdue: overdueTasks.length,
            recipes: recipes.length,
            locations: locations.length,
            licenseDone: licenses.filter((item) => item.status === "DONE").length,
            licenseTotal: licenses.length,
            budget
          },
          phases,
          nextActions,
          overdueTasks,
          purchases,
          recipes,
          licenses,
          locations,
          notes
        })
      );
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/phases", async (_req, res, next) => {
    try {
      const phases = await prisma.phase.findMany({ orderBy: { sortOrder: "asc" } });
      res.json(phases);
    } catch (error) {
      next(error);
    }
  });

  registerCrudRoutes(app);

  app.use((error, _req, res, _next) => {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Validation failed.", issues: error.issues });
    }
    console.error(error);
    return res.status(500).json({ message: "Something went wrong." });
  });

  if (process.env.NODE_ENV === "production") {
    const distDir = path.join(rootDir, "dist");
    app.use(express.static(distDir));
    app.get("*splat", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  return app;
}
